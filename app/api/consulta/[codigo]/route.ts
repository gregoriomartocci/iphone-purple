import { NextResponse } from "next/server";
import { buscarConsulta, textoDelAviso } from "@/lib/consulta";
import { normalizarCodigo } from "@/lib/codigo-consulta";

export const dynamic = "force-dynamic";

/**
 * El aviso de una consulta, ya armado, para que el lector de WhatsApp se lo
 * mande a la propia línea. Lo pide solo el lector, con el mismo secreto del
 * cron: la respuesta trae costo y proveedor, que nunca son públicos.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ codigo: string }> }
) {
  const secreto = process.env.CRON_SECRET;
  if (!secreto || request.headers.get("authorization") !== `Bearer ${secreto}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const codigo = normalizarCodigo((await params).codigo);
  const url = new URL(request.url);
  const consultas = codigo.length >= 4 ? await buscarConsulta(codigo) : [];
  if (consultas.length === 0) {
    return NextResponse.json(
      { error: "No hay ningún equipo con ese código" },
      { status: 404 }
    );
  }
  const sitio = process.env.NEXT_PUBLIC_APP_URL ?? url.origin;
  const texto = consultas
    .map((c) =>
      textoDelAviso(c, {
        cliente: url.searchParams.get("cliente") ?? undefined,
        pedido: url.searchParams.get("pedido") ?? undefined,
        sitio,
      })
    )
    .join("\n\n———\n\n");
  return NextResponse.json({ texto });
}
