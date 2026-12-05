import { NextResponse } from "next/server";
import { buscarConsulta, colorDelPedido, registrarToqueWeb } from "@/lib/consulta";
import { normalizarCodigo } from "@/lib/codigo-consulta";

export const dynamic = "force-dynamic";

/**
 * El cliente tocó "Consultar disponibilidad" en la ficha. Es público —lo llama
 * el navegador del cliente— así que acepta lo mínimo: un código que exista y el
 * texto del mensaje, recortado. No devuelve nada del equipo ni del proveedor.
 */
export async function POST(request: Request) {
  const cuerpo = (await request.json().catch(() => null)) as {
    codigo?: string;
    mensaje?: string;
  } | null;
  const codigo = normalizarCodigo(cuerpo?.codigo ?? "");
  if (codigo.length !== 6) return new NextResponse(null, { status: 204 });
  const [consulta] = await buscarConsulta(codigo);
  if (consulta) {
    const texto = (cuerpo?.mensaje ?? "").slice(0, 500) || null;
    await registrarToqueWeb(consulta, { color: colorDelPedido(consulta, texto), texto });
  }
  return new NextResponse(null, { status: 204 });
}
