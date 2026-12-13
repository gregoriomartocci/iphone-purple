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

/** Días y hora de la corrida automática (launchd, hora argentina). */
const HORA_CORRIDA = { hora: 10, minuto: 30 };
const DIAS_CORRIDA = new Set([1, 2, 3, 4, 5, 6]); // lunes a sábado

/** La hora de Buenos Aires en partes, sin depender de la zona de la máquina. */
function partesArgentina(fecha: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Argentina/Buenos_Aires",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      hourCycle: "h23",
    })
      .formatToParts(fecha)
      .map((x) => [x.type, x.value])
  );
  const dias = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return {
    anio: Number(p.year),
    mes: Number(p.month),
    dia: Number(p.day),
    hora: Number(p.hour),
    minuto: Number(p.minute),
    diaSemana: dias.indexOf(p.weekday),
  };
}

/**
 * La próxima corrida automática, como instante.
 *
 * Argentina no tiene horario de verano, así que la corrida es siempre a las
 * 13:30 UTC: se busca el primer día hábil de la lista cuya corrida todavía no
 * pasó.
 */
export function proximaCorrida(ahora: Date): Date {
  for (let d = 0; d < 8; d++) {
    const base = new Date(ahora.getTime() + d * 86_400_000);
    const p = partesArgentina(base);
    if (!DIAS_CORRIDA.has(p.diaSemana)) continue;
    const corrida = new Date(
      Date.UTC(p.anio, p.mes - 1, p.dia, HORA_CORRIDA.hora + 3, HORA_CORRIDA.minuto)
    );
    if (corrida > ahora) return corrida;
  }
  return ahora;
}

/** La corrida automática que debería haber pasado más recientemente. */
export function corridaAnterior(ahora: Date): Date {
  for (let d = 0; d < 8; d++) {
    const base = new Date(ahora.getTime() - d * 86_400_000);
    const p = partesArgentina(base);
    if (!DIAS_CORRIDA.has(p.diaSemana)) continue;
    const corrida = new Date(
      Date.UTC(p.anio, p.mes - 1, p.dia, HORA_CORRIDA.hora + 3, HORA_CORRIDA.minuto)
    );
    if (corrida <= ahora) return corrida;
  }
  return ahora;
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
  /* Una corrida "se perdió" si la que tocaba ya pasó hace más de una hora
     (margen para que termine) y la última registrada es anterior. Sin ningún
     registro todavía no se acusa nada: es el estado antes de la primera. */
  const tocaba = corridaAnterior(ahora);
  const corridaPerdida =
    ultimaCorrida !== null &&
    ahora.getTime() - tocaba.getTime() > 3_600_000 &&
    new Date(ultimaCorrida.fecha) < tocaba;

  const base = {
    ultimaSincronizacion,
    ultimaCorrida,
    proximaCorrida: proximaCorrida(ahora).toISOString(),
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
      titulo: "La actualización automática no corrió",
      detalle:
        "Tocaba la última corrida y no quedó registro. Casi siempre es que la Mac estaba apagada o dormida a esa hora.",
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
