import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ListaClientes } from "@/components/admin/ListaClientes";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "Lista para clientes" };

export const dynamic = "force-dynamic";

export default async function ListaParaClientesPage() {
  // Los mismos productos que ve el cliente en la web, incluidos los que todavía
  // no tienen foto: en una lista de texto la foto no hace falta.
  const productos = await getProducts({ incluirSinFoto: true });
  const fecha = new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date());

  return (
    <div className="max-w-6xl">
      <Link
        href="/admin/productos"
        className="text-muted-foreground hover:text-foreground mb-4 inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft className="size-3.5" /> Productos
      </Link>
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Lista para clientes</h1>
        <p className="text-muted-foreground mt-1.5">
          Elegí qué entra y copiá el texto para WhatsApp. Los precios son los de la web:
          el proveedor más barato con tu margen, en dólares.
        </p>
      </header>
      <ListaClientes productos={productos} fecha={fecha} />
    </div>
  );
}
