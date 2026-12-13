import { requireAdmin } from "@/lib/admin/publicar";
import { isSupabaseConfigured } from "@/lib/data";
import { servidorConfigurado } from "@/lib/whatsapp/servidor";
import { armarPlan, type Progreso } from "@/lib/whatsapp/actualizar";

/**
 * Arma el plan de importación y va contando qué hace mientras tanto.
 *
 * Es lo mismo que `planificarDesdeWhatsappAction`, pero en una ruta y no en
 * una Server Action porque una acción solo devuelve al final: con siete
 * listas el botón se quedaba un minuto largo diciendo "Interpretando…" sin
 * que se supiera por cuál iba.
 *
 * La respuesta es NDJSON: una línea por paso (`{ tipo: "progreso", ... }`) y
 * una última con el resultado (`{ tipo: "fin", resultado }`).
 */

export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function POST(req: Request) {
  if (!(await requireAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const pedido = (await req.json().catch(() => ({}))) as { dias?: unknown };
  const dias =
    typeof pedido.dias === "number" && pedido.dias >= 1 && pedido.dias <= 7
      ? Math.floor(pedido.dias)
      : 3;

  const codificar = new TextEncoder();
  const linea = (dato: unknown) => codificar.encode(JSON.stringify(dato) + "\n");

  const flujo = new ReadableStream<Uint8Array>({
    async start(control) {
      const enviar = (dato: unknown) => {
        try {
          control.enqueue(linea(dato));
        } catch {
          // La pestaña se cerró: el plan se termina igual, nadie lo lee.
        }
      };

      if (!isSupabaseConfigured()) {
        enviar({
          tipo: "fin",
          resultado: { ok: false, error: "Falta la base de datos." },
        });
      } else if (!servidorConfigurado()) {
        enviar({
          tipo: "fin",
          resultado: {
            ok: false,
            error:
              "Falta configurar el lector de WhatsApp. Cargá WHATSAPP_SERVIDOR_URL y WHATSAPP_SERVIDOR_TOKEN.",
          },
        });
      } else {
        const resultado = await armarPlan(dias, (p: Progreso) =>
          enviar({ tipo: "progreso", ...p })
        );
        enviar({ tipo: "fin", resultado });
      }
      control.close();
    },
  });

  return new Response(flujo, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      // Sin esto, algunos proxies juntan todo y lo entregan al final.
      "X-Accel-Buffering": "no",
    },
  });
}
