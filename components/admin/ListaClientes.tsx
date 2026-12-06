"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import {
  armarListaClientes,
  lineasDeLista,
  type EstadoLista,
} from "@/lib/lista-clientes";
import { CATEGORIES, CATEGORY_LABELS, etiquetaCategoria } from "@/types";
import type { Category, Product } from "@/types";
import { cn } from "@/lib/utils";

const ESTADOS: { valor: EstadoLista; etiqueta: string }[] = [
  { valor: "todos", etiqueta: "Sellados y seminuevos" },
  { valor: "sellados", etiqueta: "Solo sellados" },
  { valor: "seminuevos", etiqueta: "Solo seminuevos" },
];

function Chip({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={cn(
        "h-8 rounded-full border px-3 text-xs font-medium transition-colors",
        activo
          ? "border-foreground bg-foreground text-background"
          : "border-line hover:border-foreground/40"
      )}
    >
      {children}
    </button>
  );
}

/** *negrita* y _cursiva_ como las muestra WhatsApp, para ver la lista real. */
function ComoWhatsApp({ texto }: { texto: string }) {
  return texto.split(/(\*[^*\n]+\*|_[^_\n]+_)/g).map((parte, i) =>
    parte.startsWith("*") && parte.endsWith("*") && parte.length > 2 ? (
      <strong key={i}>{parte.slice(1, -1)}</strong>
    ) : parte.startsWith("_") && parte.endsWith("_") && parte.length > 2 ? (
      <em key={i} className="text-white/75">
        {parte.slice(1, -1)}
      </em>
    ) : (
      parte
    )
  );
}

const alternar = <T,>(lista: T[], valor: T) =>
  lista.includes(valor) ? lista.filter((x) => x !== valor) : [...lista, valor];

/**
 * Armador de la lista: filtros a la izquierda, el texto tal cual va a llegar
 * a la derecha. Sin marcas o categorías elegidas entran todas.
 */
export function ListaClientes({
  productos,
  fecha,
}: {
  productos: Product[];
  fecha: string;
}) {
  const [marcas, setMarcas] = useState<string[]>(["Apple"]);
  const [categorias, setCategorias] = useState<Category[]>([]);
  const [estado, setEstado] = useState<EstadoLista>("todos");
  const [copiado, setCopiado] = useState(false);

  // Cuántos equipos con stock tiene cada marca: las vacías no se ofrecen.
  const marcasDisponibles = useMemo(() => {
    const cuenta = new Map<string, number>();
    for (const l of lineasDeLista(productos, { marcas: [], categorias: [], estado })) {
      const marca = l.producto.brand.trim();
      if (marca) cuenta.set(marca, (cuenta.get(marca) ?? 0) + 1);
    }
    return [...cuenta.entries()].sort(
      (a, b) => Number(b[0] === "Apple") - Number(a[0] === "Apple") || b[1] - a[1]
    );
  }, [productos, estado]);

  const categoriasDisponibles = useMemo(() => {
    const presentes = new Set(
      lineasDeLista(productos, { marcas, categorias: [], estado }).map(
        (l) => l.producto.category
      )
    );
    return CATEGORIES.filter((c) => presentes.has(c));
  }, [productos, marcas, estado]);

  // Una categoría elegida que ya no existe con las marcas actuales no filtra.
  const categoriasVigentes = categorias.filter((c) => categoriasDisponibles.includes(c));
  const opciones = { marcas, categorias: categoriasVigentes, estado, fecha };
  const texto = armarListaClientes(productos, opciones);
  const cantidad = lineasDeLista(productos, opciones).length;
  const soloApple = marcas.length === 1 && marcas[0] === "Apple";

  async function copiar() {
    await navigator.clipboard.writeText(texto);
    setCopiado(true);
    toast.success("Lista copiada: pegala en WhatsApp");
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-6">
        <section>
          <h2 className="mb-2 text-sm font-semibold">Marcas</h2>
          <div className="flex flex-wrap gap-1.5">
            <Chip activo={marcas.length === 0} onClick={() => setMarcas([])}>
              Todas
            </Chip>
            {marcasDisponibles.map(([marca, n]) => (
              <Chip
                key={marca}
                activo={marcas.includes(marca)}
                onClick={() => setMarcas(alternar(marcas, marca))}
              >
                {marca} <span className="opacity-60">{n}</span>
              </Chip>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold">Tipo de producto</h2>
          <div className="flex flex-wrap gap-1.5">
            <Chip
              activo={categoriasVigentes.length === 0}
              onClick={() => setCategorias([])}
            >
              Todos
            </Chip>
            {categoriasDisponibles.map((c) => (
              <Chip
                key={c}
                activo={categoriasVigentes.includes(c)}
                onClick={() => setCategorias(alternar(categoriasVigentes, c))}
              >
                {soloApple ? etiquetaCategoria(c, "Apple") : CATEGORY_LABELS[c]}
              </Chip>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold">Estado</h2>
          <div className="flex flex-wrap gap-1.5">
            {ESTADOS.map((e) => (
              <Chip
                key={e.valor}
                activo={estado === e.valor}
                onClick={() => setEstado(e.valor)}
              >
                {e.etiqueta}
              </Chip>
            ))}
          </div>
        </section>

        <div className="border-line bg-surface rounded-2xl border p-4 text-sm">
          <p className="font-medium">
            {cantidad} {cantidad === 1 ? "equipo" : "equipos"} en la lista
          </p>
          <p className="text-muted-foreground mt-1">
            Solo originales con stock. Los colores al mismo precio van en una línea.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              disabled={!texto}
              onClick={copiar}
              className="bg-primary hover:bg-primary/85 text-primary-foreground inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors disabled:opacity-50"
            >
              {copiado ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copiado ? "Copiada" : "Copiar lista"}
            </button>
            <a
              href={
                texto ? `https://wa.me/?text=${encodeURIComponent(texto)}` : undefined
              }
              target="_blank"
              rel="noreferrer"
              aria-disabled={!texto}
              className={cn(
                "inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-medium text-white",
                !texto && "pointer-events-none opacity-50"
              )}
            >
              <MessageCircle className="size-4" /> Mandar por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <section className="min-w-0">
        <h2 className="mb-2 text-sm font-semibold">Así le llega al cliente</h2>
        <div className="rounded-2xl bg-[#0b141a] p-4">
          {texto ? (
            <pre className="rounded-xl bg-[#005c4b] p-4 font-sans text-[13px] leading-relaxed break-words whitespace-pre-wrap text-white">
              <ComoWhatsApp texto={texto} />
            </pre>
          ) : (
            <p className="p-6 text-center text-sm text-white/60">
              No hay equipos con stock para esos filtros.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
