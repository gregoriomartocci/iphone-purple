import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HeroFondo } from "./HeroFondo";
import { versionado } from "@/lib/assets";
import { PLAN_CANJE_ACTIVO } from "@/lib/funciones";

/**
 * Hero con fotos de fondo que se van pasando.
 *
 * El fondo lo maneja HeroFondo, que es cliente porque necesita un temporizador
 * y la posición del mouse. Todo lo demás —titular, botones— queda en el
 * servidor: es lo que tiene que estar en el HTML sí o sí, y no depende de nada
 * que pase en el navegador.
 *
 * Antes acá había un <video> con un poster, pero el video nunca existió, así
 * que en los hechos siempre se vio una foto fija. Ahora son varias.
 */
export function Hero() {
  return (
    // Ocupa la pantalla entera: al entrar se ve solo la foto. El -mt-16 la mete
    // por debajo del header, que arranca transparente sobre ella.
    <section
      data-hero
      className="bg-ink relative isolate -mt-16 flex min-h-svh items-center overflow-hidden"
    >
      {/* Las rutas se arman acá, en el servidor: llevan el hash del contenido
          para que reemplazar una foto no deje a nadie viendo la anterior, y
          leer el archivo del disco solo se puede de este lado. */}
      <HeroFondo fotos={[1, 2, 3, 4].map((n) => versionado(`hero/${n}.jpg`))} />

      {/*
        Dos capas de oscurecimiento, calibradas para que el titular se lea
        sobre CUALQUIER foto, también una clara como un escritorio junto a una
        ventana: un velo parejo que baja el brillo general, y encima un
        degradé más fuerte desde abajo, que es donde apoya el texto.
      */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 15%, rgba(123,47,190,0.28), transparent 65%)",
        }}
      />

      <div className="shell w-full pt-32 pb-20 sm:pb-24">
        <p className="eyebrow rise-in text-white/60">Equipos Apple · La Plata</p>

        {/*
          Peso liviano y tracking cerrado: a este tamaño un semibold se vuelve
          macizo, y la geométrica de la marca luce mejor abierta y fina.
        */}
        <h1
          style={{ "--delay": "80ms" } as React.CSSProperties}
          className="rise-in mt-5 max-w-4xl text-5xl leading-[0.98] font-normal tracking-[-0.03em] text-white sm:text-7xl"
        >
          El iPhone que buscás,
          <br />
          <span className="font-medium">con garantía y sin vueltas.</span>
        </h1>

        <p
          style={{ "--delay": "160ms" } as React.CSSProperties}
          className="rise-in mt-7 max-w-lg text-lg leading-relaxed text-white/70"
        >
          {PLAN_CANJE_ACTIVO
            ? "Mirá el stock real, cotizá tu equipo usado en dos minutos y escribinos."
            : "Mirá el stock real y escribinos."}
        </p>

        <div
          style={{ "--delay": "240ms" } as React.CSSProperties}
          className="rise-in mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/catalogo"
            className="text-ink inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-8 text-[15px] font-medium transition-transform duration-200 hover:scale-[1.03]"
          >
            Ver catálogo
            <ArrowRight className="size-4" />
          </Link>
          {PLAN_CANJE_ACTIVO && (
            <Link
              href="/plan-canje"
              className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 text-[15px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/50 hover:bg-white/10"
            >
              Cotizar mi equipo
            </Link>
          )}
        </div>
      </div>

      {/*
        La pista de que la página sigue.

        Es un enlace, no un adorno: quien lo toca baja al catálogo, y quien
        navega con teclado lo encuentra en el orden natural. `aria-hidden` en
        la flecha porque el texto accesible ya lo dice el enlace.
      */}
      <a
        href="#catalogo"
        aria-label="Ver lo que sigue"
        className="se-apaga-al-bajar absolute inset-x-0 bottom-7 z-10 mx-auto flex w-fit flex-col items-center gap-1.5 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[11px] tracking-[0.18em] uppercase">Ver más</span>
        <ChevronDown className="invita-a-bajar size-5" aria-hidden />
      </a>
    </section>
  );
}
