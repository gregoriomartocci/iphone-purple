"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Compartir la ficha.
 *
 * Así llega mucha venta: alguien la ve y se la manda a quien la paga. En el
 * celular se abre el menú del sistema, que ya trae WhatsApp, Instagram y lo
 * que la persona use; en la computadora no hay ese menú en todos los
 * navegadores, así que se ofrecen las dos cosas que más se hacen: mandarlo
 * por WhatsApp o copiar el enlace.
 *
 * El enlace es el canónico de la ficha, sin los parámetros de la visita, para
 * que la vista previa en el chat sea siempre la misma.
 */
export function Compartir({ nombre, slug }: { nombre: string; slug: string }) {
  const [abierto, setAbierto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const cerrarAfuera = (e: MouseEvent) => {
      if (!caja.current?.contains(e.target as Node)) setAbierto(false);
    };
    const cerrarConEsc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("mousedown", cerrarAfuera);
    document.addEventListener("keydown", cerrarConEsc);
    return () => {
      document.removeEventListener("mousedown", cerrarAfuera);
      document.removeEventListener("keydown", cerrarConEsc);
    };
  }, [abierto]);

  const enlace = () => `${window.location.origin}/catalogo/${slug}`;
  const texto = `Mirá este ${nombre} en iPhone Purple`;

  async function compartir() {
    if (
      typeof navigator.share === "function" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      try {
        await navigator.share({ title: nombre, text: texto, url: enlace() });
        return;
      } catch (e) {
        // Cerrar el menú del sistema no es un error para mostrar.
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    setAbierto((a) => !a);
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(enlace());
      setCopiado(true);
      setTimeout(() => {
        setCopiado(false);
        setAbierto(false);
      }, 1400);
    } catch {
      window.prompt("Copiá el enlace:", enlace());
    }
  }

  return (
    <div ref={caja} className="relative shrink-0">
      <button
        type="button"
        onClick={compartir}
        aria-haspopup="menu"
        aria-expanded={abierto}
        aria-label={`Compartir ${nombre}`}
        className={cn(
          "border-line bg-surface text-foreground inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-medium shadow-sm transition-all duration-200",
          "hover:border-foreground/40 hover:shadow-md active:scale-[0.97]",
          abierto && "border-foreground/40"
        )}
      >
        <Share2 className="size-4" aria-hidden />
        <span className="hidden sm:inline">Compartir</span>
      </button>

      {abierto && (
        <div
          role="menu"
          className="border-line bg-surface absolute right-0 z-30 mt-2 w-60 origin-top-right overflow-hidden rounded-2xl border p-1.5 shadow-xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              window.open(
                `https://wa.me/?text=${encodeURIComponent(`${texto}: ${enlace()}`)}`,
                "_blank",
                "noopener,noreferrer"
              );
              setAbierto(false);
            }}
            className="hover:bg-foreground/5 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-[#25D366] text-white">
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
                <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42a9.36 9.36 0 0 1 9.41 9.43c0 5.2-4.23 9.42-9.43 9.42m8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.62 23.25l5.64-1.48a11.3 11.3 0 0 0 5.79 1.48h.01c6.25 0 11.33-5.08 11.33-11.33a11.26 11.26 0 0 0-3.32-8.01" />
              </svg>
            </span>
            Enviar por WhatsApp
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={copiar}
            className="hover:bg-foreground/5 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm"
          >
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full transition-colors",
                copiado ? "bg-emerald-500 text-white" : "bg-foreground/8 text-foreground"
              )}
            >
              {copiado ? (
                <Check className="size-4" aria-hidden />
              ) : (
                <Link2 className="size-4" aria-hidden />
              )}
            </span>
            <span aria-live="polite">
              {copiado ? "¡Enlace copiado!" : "Copiar enlace"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
