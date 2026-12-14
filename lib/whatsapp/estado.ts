/**
 * ¿El catálogo está al día? La respuesta en una pantalla.
 *
 * Junta tres cosas que antes había que averiguar por separado —si el lector
 * está vinculado, cuándo corrió la actualización automática y si algún
 * proveedor mandó una lista más nueva que la publicada— y las reduce a un
 * semáforo con su motivo. Es lógica pura: la página le pasa los datos y la
 * hora, así se puede probar sin base ni WhatsApp.
 */

/** Lo que deja escrito cada corrida de `scripts/actualizar-catalogo.ts`. */
export interface CorridaAutomatica {
  fecha: string;
  ok: boolean;
  titulo: string;
  resumen: string;
}

export interface EstadoProveedor {
  nombre: string;
  /** El último mensaje con lista que mandó, de lo que tiene el lector (3 días). */
  ultimaLista: string | null;
  /** La última lista suya que se publicó. */
  ultimaPublicada: string | null;
  estado: "al-dia" | "pendiente" | "sin-listas" | "nunca";
}

export interface EstadoCatalogo {
  nivel: "verde" | "amarillo" | "rojo";
  titulo: string;
  detalle: string;
  ultimaSincronizacion: string | null;
  ultimaCorrida: CorridaAutomatica | null;
  proximaCorrida: string;
  proveedores: EstadoProveedor[];
}

/**
 * Cada cuánto corre la actualización automática (launchd, `StartInterval`).
 *
 * Corre todo el día y no a una hora fija: un proveedor que manda su lista al
 * mediodía no puede esperar a mañana. Una corrida sin listas nuevas no
 * interpreta nada y no cuesta nada.
 */
export const INTERVALO_CORRIDA_MIN = 30;

/**
 * Cuánto tiempo sin correr ya es una falla y no una demora: tres corridas
 * seguidas sin registro. Casi siempre es la Mac apagada.
 */
const ATRASO_MAXIMO_MS = 3 * INTERVALO_CORRIDA_MIN * 60_000;

/** La próxima corrida: media hora después de la última, o ya si nunca corrió. */
export function proximaCorrida(ahora: Date, ultima: string | null = null): Date {
  if (!ultima) return ahora;
  const siguiente = Date.parse(ultima) + INTERVALO_CORRIDA_MIN * 60_000;
  return new Date(Math.max(siguiente, ahora.getTime()));
}

export function estadoDelCatalogo({
  ahora,
  lectorVinculado,
  ultimaCorrida,
  proveedores,
}: {
  ahora: Date;
  /** `null` cuando esta pantalla no llega al lector (por ejemplo, en Vercel). */
  lectorVinculado: boolean | null;
  ultimaCorrida: CorridaAutomatica | null;
  proveedores: {
    nombre: string;
    ultimaLista: string | null;
    ultimaPublicada: string | null;
  }[];
}): EstadoCatalogo {
  const conEstado: EstadoProveedor[] = proveedores
    .map((p) => {
      let estado: EstadoProveedor["estado"];
      if (
        p.ultimaLista &&
        (!p.ultimaPublicada || Date.parse(p.ultimaLista) > Date.parse(p.ultimaPublicada))
      ) {
        estado = "pendiente";
      } else if (!p.ultimaPublicada) {
        estado = "nunca";
      } else if (!p.ultimaLista) {
        estado = "sin-listas";
      } else {
        estado = "al-dia";
      }
      return { ...p, estado };
    })
    .sort(
      (a, b) => orden(a.estado) - orden(b.estado) || a.nombre.localeCompare(b.nombre)
    );

  const ultimaSincronizacion =
    proveedores
      .map((p) => p.ultimaPublicada)
      .filter((f): f is string => Boolean(f))
      .sort((a, b) => Date.parse(a) - Date.parse(b))
      .at(-1) ?? null;

  const pendientes = conEstado.filter((p) => p.estado === "pendiente");
  /* La automática "no está corriendo" si la última quedó hace más de tres
     intervalos. Sin ningún registro todavía no se acusa nada: es el estado
     antes de la primera. */
  const corridaPerdida =
    ultimaCorrida !== null &&
    ahora.getTime() - Date.parse(ultimaCorrida.fecha) > ATRASO_MAXIMO_MS;

  const base = {
    ultimaSincronizacion,
    ultimaCorrida,
    proximaCorrida: proximaCorrida(ahora, ultimaCorrida?.fecha ?? null).toISOString(),
    proveedores: conEstado,
  };

  if (lectorVinculado === false) {
    return {
      ...base,
      nivel: "rojo",
      titulo: "El catálogo no se está actualizando",
      detalle:
        "El lector de WhatsApp está desvinculado: no llegan listas nuevas. Vinculalo desde esta pantalla.",
    };
  }
  if (ultimaCorrida && !ultimaCorrida.ok) {
    return {
      ...base,
      nivel: "rojo",
      titulo: "La última actualización automática falló",
      detalle: ultimaCorrida.resumen,
    };
  }
  if (corridaPerdida) {
    return {
      ...base,
      nivel: "rojo",
      titulo: "La actualización automática no está corriendo",
      detalle: `Corre cada ${INTERVALO_CORRIDA_MIN} minutos y la última fue hace más de ${(3 * INTERVALO_CORRIDA_MIN) / 60} horas y media. Casi siempre es que la Mac está apagada: al prenderla corre sola.`,
    };
  }
  if (pendientes.length > 0) {
    return {
      ...base,
      nivel: "amarillo",
      titulo: `${pendientes.length} ${pendientes.length === 1 ? "lista nueva sin publicar" : "listas nuevas sin publicar"}`,
      detalle: `${pendientes.map((p) => p.nombre).join(", ")} ${pendientes.length === 1 ? "mandó una lista más nueva" : "mandaron listas más nuevas"} que la publicada. Entra en la próxima corrida, o armá el plan ahora.`,
    };
  }
  return {
    ...base,
    nivel: "verde",
    titulo: "Catálogo al día",
    detalle:
      lectorVinculado === null
        ? "Lo publicado coincide con la última corrida. El estado del lector se ve desde el panel de la Mac."
        : "Cada proveedor está publicado con la última lista que mandó.",
  };
}

function orden(e: EstadoProveedor["estado"]): number {
  return { pendiente: 0, nunca: 1, "sin-listas": 2, "al-dia": 3 }[e];
}
