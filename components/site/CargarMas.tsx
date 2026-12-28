"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { Loader2 } from "lucide-react";

/**
 * Carga la tanda siguiente sola, cuando la persona llega al final de la lista.
 *
 * Sigue siendo un enlace a `?ver=N`: si el navegador no tiene JavaScript o no
 * avisa cuando el final entra en pantalla, tocarlo hace lo mismo. Empieza a
 * pedir un poco antes de llegar (600 px), así en el celular los equipos
 * nuevos ya están cuando el dedo termina de deslizar.
 *
 * Usa `replace` y no `push`: cada tanda no es una página nueva, y "atrás"
 * tiene que volver a donde estaba la persona antes de entrar al catálogo, no
 * desandar tanda por tanda.
 */
export function CargarMas({
  href,
  visibles,
  total,
}: {
  href: string;
  visibles: number;
  total: number;
}) {
  const router = useRouter();
  const [cargando, startTransition] = useTransition();
  const marca = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = marca.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        observador.disconnect();
        startTransition(() => router.replace(href, { scroll: false }));
      },
      { rootMargin: "600px 0px" }
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [href, router]);

  return (
    <div className="mt-10 flex flex-col items-center gap-2">
      <Link
        ref={marca}
        href={href}
        replace
        scroll={false}
        className="text-muted-foreground inline-flex items-center gap-2 text-sm"
      >
        {cargando && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {cargando ? "Cargando más equipos…" : `Viendo ${visibles} de ${total} equipos`}
      </Link>
    </div>
  );
}
