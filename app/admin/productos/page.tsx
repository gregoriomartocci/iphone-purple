import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ListChecks } from "lucide-react";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { getSettings, isSupabaseConfigured } from "@/lib/data";
import { getOfertasPorVariante, getProductsConCosto } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Productos" };

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, settings] = await Promise.all([getProductsConCosto(), getSettings()]);
  const extras = await getOfertasPorVariante(settings.dollarRate);

  return (
    <div className="max-w-6xl">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Productos</h1>
          <p className="text-muted-foreground mt-1.5">
            Editá precio y stock directo en la tabla. El resto se carga desde el
            importador.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/productos/lista"
            className="border-line hover:border-foreground/40 inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors"
          >
            <ListChecks className="size-4" />
            Lista para clientes
          </Link>
          <Link
            href="/admin/importar"
            className="bg-primary hover:bg-primary/85 text-primary-foreground inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors"
          >
            Importar lista
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </header>

      <ProductsTable
        products={products}
        dollarRate={settings.dollarRate}
        extras={extras}
        supabaseReady={isSupabaseConfigured()}
      />
    </div>
  );
}
