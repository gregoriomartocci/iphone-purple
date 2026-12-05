"use server";

import { spawn } from "node:child_process";
import { mkdirSync, openSync } from "node:fs";
import { join } from "node:path";
import { revalidatePath } from "next/cache";
import { armarPlan, publicarPlan } from "@/lib/whatsapp/actualizar";
import { z } from "zod";
import { getSettings, isSupabaseConfigured } from "@/lib/data";
import {
  pedirPerfil,
  reanudarLector,
  pedirQr,
  pedirSalud,
  servidorConfigurado,
} from "@/lib/whatsapp/servidor";
import {
  NO_DB,
  ParsedRowSchema,
  requireAdmin,
  type ActionResult,
} from "@/lib/admin/publicar";
import type { ParsedRow } from "@/types";
import type { PerfilContacto } from "@/lib/whatsapp/servidor";

import type { PlanParaRevisar } from "@/lib/whatsapp/actualizar";
export type { LoteProveedor, PlanParaRevisar } from "@/lib/whatsapp/actualizar";

/**
 * Los dos pasos del panel: armar el plan y publicarlo. La lógica vive en
 * `lib/whatsapp/actualizar.ts`, que comparte con la actualización automática;
 * acá queda lo propio de la pantalla: exigir admin y refrescar las páginas.
 */

export async function planificarDesdeWhatsappAction(
  dias = 3
): Promise<ActionResult<PlanParaRevisar>> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  if (!isSupabaseConfigured()) return { ok: false, error: NO_DB };
  if (!servidorConfigurado()) {
    return {
      ok: false,
      error:
        "Falta configurar el lector de WhatsApp. Cargá WHATSAPP_SERVIDOR_URL y WHATSAPP_SERVIDOR_TOKEN.",
    };
  }

  return armarPlan(dias);
}

/**
 * Prende el lector desde el panel, sin terminal.
 *
 * Esto arranca un proceso que **sobrevive al sitio**: `detached` lo saca del
 * grupo del padre y `unref()` suelta la referencia, así que sigue andando
 * cuando el servidor de desarrollo se reinicia o se cierra. Está verificado,
 * no supuesto.
 *
 * Por qué no es un agujero de seguridad, que es la pregunta razonable al ver a
 * una web lanzar procesos:
 *
 * - No recibe ningún parámetro. El ejecutable es el propio Node del proceso y
 *   el script es una ruta fija del repo. Nada que venga del cliente llega a la
 *   línea de comandos, así que no hay nada que inyectar.
 * - Exige sesión y rol admin, como toda acción del panel.
 * - Se niega en producción. Allá el lector vive en su propio servicio, siempre
 *   prendido, y el sistema de archivos de Vercel no sostiene un proceso: dejar
 *   que lo intente sería ofrecer un botón que no puede funcionar.
 *
 * La salida va a un archivo porque si no, un arranque fallido es invisible: el
 * proceso muere sin dejar nada y la pantalla solo sabe que nadie contesta.
 */
export async function arrancarLectorAction(): Promise<
  ActionResult<{ yaEstaba: boolean }>
> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };

  if (process.env.VERCEL) {
    return {
      ok: false,
      error:
        "En producción el lector corre en su propio servicio y queda prendido siempre. Este botón solo sirve en tu máquina.",
    };
  }

  if (!servidorConfigurado()) {
    return {
      ok: false,
      error: "Faltan WHATSAPP_SERVIDOR_URL y WHATSAPP_SERVIDOR_TOKEN en .env.local.",
    };
  }

  // Si ya hay uno andando, no se levanta un segundo: pelearían por el puerto y
  // por el directorio de sesión.
  const antes = await pedirSalud();
  if (antes.ok) return { ok: true, data: { yaEstaba: true } };

  try {
    const raiz = process.cwd();
    const puerto = new URL(process.env.WHATSAPP_SERVIDOR_URL!).port || "8080";
    const sesion = join(raiz, ".whatsapp-auth");
    mkdirSync(sesion, { recursive: true });

    /* Fuera de .whatsapp-auth: ese directorio se borra cuando un intento de
       vinculación no prospera, y se llevaba el registro justo cuando hacía
       falta leerlo para entender por qué falló. */
    const registro = openSync(join(raiz, "lector-whatsapp.log"), "a");

    const hijo = spawn(process.execPath, [join(raiz, "scripts/whatsapp/servidor.mjs")], {
      cwd: raiz,
      detached: true,
      stdio: ["ignore", registro, registro],
      env: {
        ...process.env,
        TOKEN_WHATSAPP: process.env.WHATSAPP_SERVIDOR_TOKEN,
        /*
         * La línea que se espera sale de la configuración del negocio, que es
         * donde ya estaba: el número que el sitio publica es el mismo que hay
         * que vincular. Pasarlo acá hace que el lector se niegue solo si
         * alguien escanea con otra cuenta, sin depender de que el panel lo
         * chequee después.
         */
        WHATSAPP_NUMERO: (await getSettings()).whatsappNumber,
        SITIO_URL: process.env.NEXT_PUBLIC_APP_URL,
        PORT: puerto,
        AUTH_DIR: sesion,
        DIAS: process.env.WHATSAPP_DIAS ?? "3",
      },
    });
    hijo.unref();

    /*
     * Se espera a que conteste en vez de devolver "lo lancé". Arrancar y
     * fallar al segundo es un caso corriente —puerto ocupado, sesión corrupta—
     * y en ese caso la pantalla mostraría un éxito que no pasó.
     */
    for (let intento = 0; intento < 24; intento++) {
      await new Promise((listo) => setTimeout(listo, 500));
      if ((await pedirSalud()).ok) {
        revalidatePath("/admin/whatsapp");
        return { ok: true, data: { yaEstaba: false } };
      }
    }

    return {
      ok: false,
      error:
        "El lector arrancó pero no contestó en 12 segundos. Mirá .whatsapp-auth/lector.log para ver qué dijo.",
    };
  } catch (err) {
    console.error("[whatsapp] arrancar lector:", err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "No se pudo arrancar el lector.",
    };
  }
}

/**
 * Vuelve a pedir vinculación después de que el lector se puso en pausa.
 *
 * La pausa existe porque un lector encendido y sin vincular pide un QR nuevo
 * cada veinte segundos para siempre: así gastó 3247 vinculaciones en tres
 * días y WhatsApp terminó frenando la línea. Reanudar lo decide una persona
 * que está mirando la pantalla, que es la condición que faltaba.
 */
export async function reanudarLectorAction(): Promise<ActionResult> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  if (!servidorConfigurado()) {
    return { ok: false, error: "El lector de WhatsApp no está configurado." };
  }
  const r = await reanudarLector();
  if (!r.ok) return { ok: false, error: r.detalle };
  return { ok: true };
}

/**
 * El QR para vincular la línea, para mostrarlo en el panel.
 *
 * Existe porque la alternativa era peor: el QR se dibujaba en la terminal del
 * proceso, y en Railway eso significa ir a buscarlo a los logs del servicio.
 *
 * Caduca en segundos, así que la pantalla lo vuelve a pedir sola. El SVG llega
 * ya dibujado desde el lector: el string crudo es la credencial que vincula la
 * cuenta y no hace falta que pase por acá.
 */
export async function pedirQrAction(): Promise<
  ActionResult<{ svg: string | null; vinculado: boolean }>
> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  if (!servidorConfigurado()) {
    return { ok: false, error: "El lector de WhatsApp no está configurado." };
  }

  const r = await pedirQr();
  if (!r.ok) return { ok: false, error: r.detalle };
  return { ok: true, data: { svg: r.datos.svg, vinculado: r.datos.vinculado } };
}

/**
 * Quién es ese remitente, según lo que WhatsApp deje ver.
 *
 * El identificador no dice nada y la lista a veces tampoco trae el nombre.
 * Esto es el último recurso antes de preguntarle a una persona: el perfil de
 * negocio —descripción, rubro, dirección, sitio— y el estado del contacto,
 * donde muchos mayoristas escriben justamente a qué se dedican.
 */
export async function perfilDeContactoAction(
  id: string
): Promise<ActionResult<PerfilContacto>> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  if (!servidorConfigurado()) {
    return { ok: false, error: "El lector de WhatsApp no está configurado." };
  }
  const r = await pedirPerfil(id);
  if (!r.ok) return { ok: false, error: r.detalle };
  return { ok: true, data: r.datos };
}

const PublicarSchema = z.object({
  lotes: z
    .array(
      z.object({
        proveedorId: z.string().min(1),
        marginPct: z.number().min(0).max(300),
        rawText: z.string(),
        filas: z.array(ParsedRowSchema),
        listaCompleta: z.array(ParsedRowSchema),
      })
    )
    .min(1, "No hay nada para publicar."),
  sinStock: z.array(z.string()),
  dollarRate: z.number().positive(),
});

export async function publicarPlanAction(
  input: z.input<typeof PublicarSchema>
): Promise<ActionResult<{ publicados: number; enCero: number }>> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  if (!isSupabaseConfigured()) return { ok: false, error: NO_DB };

  const parsed = PublicarSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos" };
  }

  try {
    const { publicados, enCero } = await publicarPlan({
      ...parsed.data,
      lotes: parsed.data.lotes.map((l) => ({
        ...l,
        filas: l.filas as ParsedRow[],
        listaCompleta: l.listaCompleta as ParsedRow[],
      })),
    });

    // También las fichas de cada producto, que muestran el precio.
    revalidatePath("/", "layout");

    return { ok: true, data: { publicados, enCero } };
  } catch (err) {
    console.error("[whatsapp] publicar plan:", err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "No se pudo publicar el plan.",
    };
  }
}
