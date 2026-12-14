import { CheckCircle2, CircleAlert, XCircle } from "lucide-react";
import type { EstadoCatalogo as Estado, EstadoProveedor } from "@/lib/whatsapp/estado";
import { INTERVALO_CORRIDA_MIN } from "@/lib/whatsapp/estado";
import { cn } from "@/lib/utils";

/**
 * El semáforo del catálogo, arriba de todo en la pantalla de WhatsApp.
 *
 * Responde de un vistazo la pregunta de todos los días —"¿lo que ve el
 * cliente es lo último que mandaron los proveedores?"— y, debajo, el detalle
 * por proveedor para cuando la respuesta es que no.
 */

const formatoFecha = new Intl.DateTimeFormat("es-AR", {
  timeZone: "America/Argentina/Buenos_Aires",
  weekday: "short",
  day: "numeric",
  month: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function fecha(iso: string | null): string {
  if (!iso) return "—";
  return formatoFecha.format(new Date(iso)).replace(",", "");
}

/** "hace 3 h", "hace 2 días": la fecha exacta va al lado. */
function hace(iso: string, ahora: string): string {
  const minutos = Math.max(0, (Date.parse(ahora) - Date.parse(iso)) / 60_000);
  if (minutos < 60) return `hace ${Math.round(minutos)} min`;
  const horas = minutos / 60;
  if (horas < 24) return `hace ${Math.round(horas)} h`;
  const dias = Math.round(horas / 24);
  return `hace ${dias} ${dias === 1 ? "día" : "días"}`;
}

const NIVEL = {
  verde: {
    icono: CheckCircle2,
    caja: "border-emerald-400/25 bg-emerald-400/[0.06]",
    texto: "text-emerald-300",
  },
  amarillo: {
    icono: CircleAlert,
    caja: "border-amber-400/25 bg-amber-400/[0.07]",
    texto: "text-amber-200",
  },
  rojo: {
    icono: XCircle,
    caja: "border-red-400/30 bg-red-400/[0.07]",
    texto: "text-red-300",
  },
};

const ESTADO_PROVEEDOR: Record<
  EstadoProveedor["estado"],
  { texto: string; clase: string }
> = {
  "al-dia": { texto: "Al día", clase: "text-emerald-300 bg-emerald-400/10" },
  pendiente: {
    texto: "Lista nueva sin publicar",
    clase: "text-amber-200 bg-amber-400/10",
  },
  "sin-listas": { texto: "Sin listas en 3 días", clase: "text-white/50 bg-white/[0.06]" },
  nunca: { texto: "Nunca publicado", clase: "text-red-300 bg-red-400/10" },
};

export function EstadoCatalogo({ estado, ahora }: { estado: Estado; ahora: string }) {
  const nivel = NIVEL[estado.nivel];
  const Icono = nivel.icono;
  const corrida = estado.ultimaCorrida;

  return (
    <section className={cn("rounded-2xl border p-5", nivel.caja)}>
      <div className="flex items-start gap-3">
        <Icono className={cn("mt-0.5 size-5 shrink-0", nivel.texto)} />
        <div>
          <h2 className={cn("font-semibold", nivel.texto)}>{estado.titulo}</h2>
          <p className="mt-1 text-sm text-white/65">{estado.detalle}</p>
        </div>
      </div>

      <dl className="mt-5 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-white/45">Última sincronización</dt>
          <dd className="mt-0.5 text-white">
            {estado.ultimaSincronizacion
              ? `${hace(estado.ultimaSincronizacion, ahora)} · ${fecha(estado.ultimaSincronizacion)}`
              : "Nunca"}
          </dd>
        </div>
        <div>
          <dt className="text-white/45">Última corrida automática</dt>
          <dd className="mt-0.5 text-white">
            {corrida ? (
              <>
                {hace(corrida.fecha, ahora)} · {fecha(corrida.fecha)}
                <span className="block text-xs text-white/45">{corrida.resumen}</span>
              </>
            ) : (
              "Sin registro todavía"
            )}
          </dd>
        </div>
        <div>
          <dt className="text-white/45">Próxima corrida</dt>
          <dd className="mt-0.5 text-white">
            {fecha(estado.proximaCorrida)}
            <span className="block text-xs text-white/45">
              Cada {INTERVALO_CORRIDA_MIN} minutos, con la Mac prendida
            </span>
          </dd>
        </div>
      </dl>

      {estado.proveedores.length > 0 && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-white/[0.07]">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-white/[0.03] text-xs text-white/45">
              <tr>
                <th className="px-4 py-2 font-medium">Proveedor</th>
                <th className="px-4 py-2 font-medium">Última lista recibida</th>
                <th className="px-4 py-2 font-medium">Última publicada</th>
                <th className="px-4 py-2 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {estado.proveedores.map((p) => (
                <tr key={p.nombre}>
                  <td className="px-4 py-2 text-white">{p.nombre}</td>
                  <td className="tnum px-4 py-2 text-white/65">{fecha(p.ultimaLista)}</td>
                  <td className="tnum px-4 py-2 text-white/65">
                    {fecha(p.ultimaPublicada)}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={cn(
                        "inline-block rounded-full px-2 py-0.5 text-xs whitespace-nowrap",
                        ESTADO_PROVEEDOR[p.estado].clase
                      )}
                    >
                      {ESTADO_PROVEEDOR[p.estado].texto}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
