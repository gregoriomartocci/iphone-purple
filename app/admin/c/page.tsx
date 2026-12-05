import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { normalizarCodigo } from "@/lib/codigo-consulta";

export const metadata: Metadata = { title: "Buscar código" };

/** Pegás el código que vino en el mensaje del cliente y te lleva a su ficha. */
export default async function BuscarCodigoPage({
  searchParams,
}: {
  searchParams: Promise<{ codigo?: string }>;
}) {
  // El buscador de Consultas manda el código por la dirección.
  const pedido = normalizarCodigo((await searchParams).codigo ?? "");
  if (pedido) redirect(`/admin/c/${pedido}`);

  async function buscar(form: FormData) {
    "use server";
    const codigo = normalizarCodigo(String(form.get("codigo") ?? ""));
    if (codigo) redirect(`/admin/c/${codigo}`);
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-semibold">Consulta de un cliente</h1>
      <p className="text-muted-foreground mt-1.5">
        Pegá el código que aparece al final del mensaje de WhatsApp («código A3F9C1») y te
        digo a qué proveedor pedírselo.
      </p>
      <form action={buscar} className="mt-6 flex gap-2">
        <input
          name="codigo"
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          placeholder="A3F9C1"
          className="border-line bg-surface h-12 flex-1 rounded-xl border px-4 text-lg tracking-widest uppercase"
        />
        <button className="bg-foreground text-background h-12 rounded-xl px-5 font-medium">
          Buscar
        </button>
      </form>
    </div>
  );
}
