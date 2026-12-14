/**
 * Actualización diaria del catálogo desde las listas de WhatsApp.
 *
 * Hace lo mismo que el panel —"Armar el plan" y "Publicar"—, sin nadie
 * mirando entre los dos pasos. Por eso publica solo lo que pasó los
 * controles del plan: una lista frenada (un precio que saltó, una lista que se
 * achicó de golpe) no entra en ningún lote y queda para revisar a mano.
 *
 * Cada corrida deja un informe en informes-actualizacion/ y avisa con una
 * notificación de macOS. Si no hay listas nuevas, no gasta nada y lo dice.
 *
 * Uso:
 *   npm run catalogo:actualizar            arma y publica
 *   npm run catalogo:actualizar -- --plan  solo arma el plan y lo muestra
 *   npm run catalogo:actualizar -- --si-falta
 *       corre solo si se perdió la última corrida programada (lun-sáb 10:30);
 *       es lo que lanza launchd al prender la Mac
 *
 * Lo corre todos los días launchd (ver docs/actualizacion-diaria.md).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(import.meta.dirname, "..");

// Las variables del proyecto, como las lee Next en desarrollo.
// En el servidor propio las variables las pone Docker y no hay .env.local.
const envLocal = path.join(RAIZ, ".env.local");
for (const linea of (existsSync(envLocal) ? readFileSync(envLocal, "utf8") : "").split(
  "\n"
)) {
  const m = linea.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
}

const soloPlan = process.argv.includes("--plan");
const siFalta = process.argv.includes("--si-falta");
const ahora = new Date();
const sello = ahora.toISOString().slice(0, 16).replace(/[:T]/g, "-");

function avisar(titulo: string, texto: string) {
  try {
    execFileSync("osascript", [
      "-e",
      `display notification ${JSON.stringify(texto)} with title ${JSON.stringify(titulo)}`,
    ]);
  } catch {
    // Sin sesión gráfica no hay notificación; el informe queda igual.
  }
}

async function main() {
  const { armarPlan, publicarPlan } = await import("../lib/whatsapp/actualizar");
  const lineas: string[] = [
    `Actualización del catálogo · ${ahora.toLocaleString("es-AR")}`,
    "",
  ];

  // Tres días, como la ventana del lector: el lunes tiene que alcanzar las
  // listas del viernes a la tarde, que dos días dejaban afuera.
  const plan = await armarPlan(3);
  if (!plan.ok) {
    lineas.push(`Sin cambios: ${plan.error}`);
    return { lineas, titulo: "Catálogo sin cambios", resumen: plan.error };
  }

  const { lotes, frenadas, sinStock, avisos, dollarRate, listasInterpretadas } =
    plan.data;
  const filas = lotes.reduce((n, l) => n + l.filas.length, 0);
  lineas.push(
    `Listas leídas: ${listasInterpretadas} · dólar ${dollarRate}`,
    `Para publicar: ${filas} equipos de ${lotes.length} proveedores · ${sinStock.length} quedan sin stock`,
    ""
  );
  for (const l of lotes) {
    lineas.push(`${l.proveedorNombre} (margen ${l.marginPct} %):`);
    l.filas.forEach((f, i) => {
      const p = l.previa[i];
      lineas.push(
        `  ${f.model} ${f.memory ? f.memory + " " : ""}${f.storage} ${f.grade} → $ ${p.precioArs.toLocaleString("es-AR")} (${p.coincidencia.tipo})`
      );
    });
  }
  if (frenadas.length) {
    lineas.push("", "FRENADAS, para revisar en el panel:");
    for (const f of frenadas)
      lineas.push(`  ${f.proveedor}: ${f.revisiones.map((r) => r.detalle).join(" · ")}`);
  }
  for (const a of avisos)
    lineas.push("", `Avisos de ${a.proveedor}:`, ...a.textos.map((t) => `  ${t}`));

  if (soloPlan || lotes.length === 0) {
    return {
      lineas,
      titulo: soloPlan ? "Plan armado (sin publicar)" : "Nada para publicar",
      resumen: `${filas} equipos listos · ${frenadas.length} listas frenadas`,
    };
  }

  const { publicados, enCero } = await publicarPlan({
    lotes: lotes.map((l) => ({
      proveedorId: l.proveedorId,
      marginPct: l.marginPct,
      rawText: l.rawText,
      filas: l.filas,
      listaCompleta: l.listaCompleta,
    })),
    sinStock,
    dollarRate,
  });
  lineas.push("", `PUBLICADO: ${publicados} equipos actualizados · ${enCero} sin stock`);
  return {
    lineas,
    titulo: frenadas.length
      ? "Catálogo actualizado, con listas para revisar"
      : "Catálogo actualizado",
    resumen: `${publicados} equipos al día${frenadas.length ? ` · ${frenadas.length} listas frenadas` : ""}`,
  };
}

/**
 * Qué productos activos no tienen foto, o tienen menos de tres.
 *
 * Corre en cada actualización, haya o no listas nuevas: un producto que llega
 * por primera vez desde un proveedor se crea sin foto, y eso no puede quedar
 * sin que nadie se entere.
 */
async function controlDeFotos() {
  const { createAdminClient } = await import("../lib/supabase/server");
  const { data, error } = await createAdminClient()
    .from("products")
    .select("name, images:product_images(id)")
    .eq("status", "active");
  if (error) throw new Error(error.message);
  const filas = (data ?? []) as { name: string; images: unknown[] }[];
  return {
    sinFoto: filas.filter((p) => p.images.length === 0).map((p) => p.name),
    pocas: filas
      .filter((p) => p.images.length > 0 && p.images.length < 3)
      .map((p) => p.name),
  };
}

/**
 * Completa el número para pedidos de cada proveedor con lo que sabe el lector.
 *
 * En comunidades y difusiones WhatsApp oculta el número y muestra un id
 * interno. El lector guarda en contactos-whatsapp.json el número real de cada
 * id que lo tiene —porque está en la agenda del teléfono o hubo un chat
 * privado—, y acá se carga solo. Nunca pisa un número cargado a mano.
 */
async function completarContactos(): Promise<string[]> {
  const { createAdminClient } = await import("../lib/supabase/server");
  const { getContactosProveedores } = await import("../lib/data/admin");
  let mapa: Map<string, { telefono?: string | null }>;
  try {
    mapa = new Map(
      // En la Mac está junto al repo; en el servidor propio, en el volumen del lector.
      JSON.parse(
        readFileSync(
          process.env.CONTACTOS_WHATSAPP ?? path.join(RAIZ, "contactos-whatsapp.json"),
          "utf8"
        )
      )
    );
  } catch {
    return [];
  }
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("suppliers")
    .select("id, name, phone")
    .eq("is_active", true);
  const contactos = await getContactosProveedores();
  const nuevos: string[] = [];
  for (const p of data ?? []) {
    if (contactos[p.id]) continue;
    const id = String(p.phone ?? "").replace(/\D/g, "");
    const telefono = id ? mapa.get(id)?.telefono : null;
    if (telefono) {
      contactos[p.id] = telefono;
      nuevos.push(`${p.name} (${telefono})`);
    }
  }
  if (nuevos.length) {
    const { error } = await supabase.from("store_settings").upsert(
      {
        key: "contactosProveedores",
        value: contactos,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );
    if (error) throw new Error(error.message);
  }
  return nuevos;
}

/**
 * Deja asentada la corrida en la base, para que el panel muestre cuándo fue
 * la última y cómo salió, también desde el sitio publicado, que no ve los
 * informes de esta Mac. Si falla, la corrida no se da por fallida: el
 * catálogo ya quedó actualizado.
 */
async function registrarCorrida(c: { ok: boolean; titulo: string; resumen: string }) {
  if (soloPlan) return;
  try {
    const { createAdminClient } = await import("../lib/supabase/server");
    await createAdminClient()
      .from("store_settings")
      .upsert(
        {
          key: "ultimaActualizacion",
          value: { fecha: new Date().toISOString(), ...c },
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );
  } catch (err) {
    console.error("No se pudo registrar la corrida:", err);
  }
}

/**
 * Si la Mac estaba apagada a las 10:30, launchd no recupera la corrida: solo
 * la recupera si la Mac estaba dormida. Por eso al prender (RunAtLoad) se
 * corre con --si-falta, que mira en la base cuándo fue la última corrida que
 * salió bien y solo sigue si es anterior a la que tocaba.
 */
async function hayQueCorrer(): Promise<boolean> {
  const { corridaAnterior } = await import("../lib/whatsapp/estado");
  const { createAdminClient } = await import("../lib/supabase/server");
  const { data } = await createAdminClient()
    .from("store_settings")
    .select("value")
    .eq("key", "ultimaActualizacion")
    .maybeSingle();
  const ultima = data?.value as { fecha?: string; ok?: boolean } | undefined;
  const debida = corridaAnterior(new Date());
  if (ultima?.ok && ultima.fecha && Date.parse(ultima.fecha) >= debida.getTime()) {
    console.log(
      `La corrida de ${debida.toLocaleString("es-AR")} ya se hizo; nada que recuperar.`
    );
    return false;
  }
  return true;
}

/**
 * Recién prendida, la Mac tarda en tener internet y el lector en reconectarse
 * con WhatsApp y bajar los mensajes. Se espera a que diga que está vinculado,
 * hasta diez minutos, y un minuto más para que termine de sincronizar.
 */
async function esperarLector() {
  const { pedirSalud } = await import("../lib/whatsapp/servidor");
  const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 40; i++) {
    const salud = await pedirSalud().catch(() => null);
    if (salud?.ok && salud.datos.vinculado) {
      await espera(60_000);
      return;
    }
    await espera(15_000);
  }
  throw new Error(
    "El lector de WhatsApp no se conectó en 10 minutos después de prender la Mac."
  );
}

async function arrancar() {
  if (siFalta) {
    if (!(await hayQueCorrer())) process.exit(0);
    await esperarLector();
  }
  return main();
}

arrancar()
  .then(async (r) => {
    const nuevos = await completarContactos().catch(() => []);
    if (nuevos.length)
      r.lineas.push("", `Números de proveedores cargados solos: ${nuevos.join(" · ")}`);
    const fotos = await controlDeFotos().catch(() => null);
    if (fotos) {
      r.lineas.push(
        "",
        `SIN FOTO (${fotos.sinFoto.length}): ${fotos.sinFoto.join(" · ") || "ninguno"}`,
        `CON MENOS DE 3 FOTOS (${fotos.pocas.length}): ${fotos.pocas.join(" · ") || "ninguno"}`
      );
      if (fotos.sinFoto.length) r.resumen += ` · ${fotos.sinFoto.length} sin foto`;
    }
    return r;
  })
  .then(async ({ lineas, titulo, resumen }) => {
    await registrarCorrida({ ok: true, titulo, resumen });
    const dir = path.join(RAIZ, "informes-actualizacion");
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, `${sello}.txt`), lineas.join("\n") + "\n");
    console.log(lineas.join("\n"));
    avisar(titulo, resumen);
  })
  .catch(async (e) => {
    const texto = e instanceof Error ? e.message : String(e);
    console.error("La actualización falló:", texto);
    await registrarCorrida({
      ok: false,
      titulo: "La actualización falló",
      resumen: texto.slice(0, 300),
    });
    avisar("La actualización del catálogo falló", texto.slice(0, 120));
    process.exit(1);
  });
