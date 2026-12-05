import { NextResponse } from "next/server";
import {
  buscarConsulta,
  colorDelPedido,
  equiposDeCodigos,
  registrarConsulta,
  textoDelAviso,
  type ClienteConsulta,
} from "@/lib/consulta";
import { normalizarCodigo } from "@/lib/codigo-consulta";

export const dynamic = "force-dynamic";

/**
 * Una consulta de cliente que detectó el lector de WhatsApp: se guarda para la
 * sección Consultas del panel y se devuelve el aviso armado para mandarlo a la
 * propia línea. Solo la llama el lector, con el secreto del cron.
 */
export async function POST(request: Request) {
  const secreto = process.env.CRON_SECRET;
  if (!secreto || request.headers.get("authorization") !== `Bearer ${secreto}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const cuerpo = (await request.json().catch(() => ({}))) as {
    codigo?: string;
    mensajeId?: string;
    jid?: string;
    pedido?: string;
    cliente?: ClienteConsulta & { codigosPrevios?: string[] };
  };
  const codigo = normalizarCodigo(cuerpo.codigo ?? "");
  const consultas = codigo.length >= 4 ? await buscarConsulta(codigo) : [];
  if (consultas.length === 0) {
    return NextResponse.json(
      { error: "No hay ningún equipo con ese código" },
      { status: 404 }
    );
  }

  const { codigosPrevios = [], ...resto } = cuerpo.cliente ?? {};
  const cliente: ClienteConsulta = {
    ...resto,
    consultasPrevias: await equiposDeCodigos(codigosPrevios.slice(0, 3)),
  };
  const sitio = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
  const pedido = (cuerpo.pedido ?? "").slice(0, 1000);

  for (const c of consultas) {
    await registrarConsulta(c, {
      mensajeId:
        consultas.length > 1
          ? `${cuerpo.mensajeId}-${c.codigo}`
          : (cuerpo.mensajeId ?? null),
      jid: cuerpo.jid ?? null,
      pedido,
      color: colorDelPedido(c, pedido),
      cliente,
    });
  }
  const texto = consultas
    .map((c) => textoDelAviso(c, { cliente, pedido, sitio }))
    .join("\n\n———\n\n");
  return NextResponse.json({ texto });
}
