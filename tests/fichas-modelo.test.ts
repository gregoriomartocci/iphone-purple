import { describe, expect, it } from "vitest";
import { FICHAS } from "@/lib/data/fichas";
import { configuracionDe } from "@/lib/data/fichas/configuracion";

/**
 * Las fichas escritas modelo por modelo las cargan varias personas (y
 * agentes) en paralelo. Estas pruebas son la vara mínima para que una ficha
 * entre: de dónde sale, sin datos vacíos y sin dos fichas para un producto.
 */
describe("fichas escritas por modelo", () => {
  it("cada producto tiene una sola ficha", () => {
    const vistos = new Map<string, string>();
    for (const f of FICHAS) {
      for (const slug of f.slugs) {
        expect(
          vistos.get(slug),
          `${slug} está en "${vistos.get(slug)}" y en "${f.modelo}"`
        ).toBeUndefined();
        vistos.set(slug, f.modelo);
      }
    }
  });

  it("cada ficha dice de dónde sale, con páginas oficiales", () => {
    for (const f of FICHAS) {
      expect(f.fuentes.length, f.modelo).toBeGreaterThan(0);
      for (const url of f.fuentes) expect(url, f.modelo).toMatch(/^https:\/\//);
    }
  });

  it("no hay campos ni valores vacíos, ni campos repetidos en una sección", () => {
    for (const f of FICHAS) {
      expect(f.slugs.length, f.modelo).toBeGreaterThan(0);
      for (const s of f.secciones) {
        expect(s.datos.length, `${f.modelo} · ${s.titulo}`).toBeGreaterThan(0);
        const campos = s.datos.map(([c]) => c);
        expect(new Set(campos).size, `${f.modelo} · ${s.titulo}`).toBe(campos.length);
        for (const [c, v] of s.datos) {
          expect(c.trim(), f.modelo).not.toBe("");
          expect(v.trim(), `${f.modelo} · ${c}`).not.toBe("");
        }
      }
      const nombres = (f.configuraciones ?? []).map((c) => c.nombre);
      expect(new Set(nombres).size, f.modelo).toBe(nombres.length);
      for (const c of f.configuraciones ?? [])
        expect(c.datos.length, `${f.modelo} · ${c.nombre}`).toBeGreaterThan(0);
    }
  });
});

describe("configuracionDe", () => {
  const air = [
    { nombre: "16 GB · 512 GB", datos: [["GPU", "8 núcleos"]] as [string, string][] },
    { nombre: "24 GB · 1 TB", datos: [["GPU", "10 núcleos"]] as [string, string][] },
  ];

  it("reconoce la configuración aunque el catálogo escriba sin espacios", () => {
    expect(configuracionDe(air, { memoria: "16GB", storage: "512GB" })?.datos[0][1]).toBe(
      "8 núcleos"
    );
    expect(configuracionDe(air, { memoria: "24GB", storage: "1TB" })?.datos[0][1]).toBe(
      "10 núcleos"
    );
  });

  it("no afirma nada si la variante no coincide con ninguna", () => {
    expect(configuracionDe(air, { memoria: "32GB", storage: "1TB" })).toBeNull();
    expect(configuracionDe(air, { storage: "512GB" })).toBeNull();
  });

  it("no elige al azar si coinciden dos", () => {
    const ambiguas = [
      { nombre: "512 GB", datos: [["GPU", "8 núcleos"]] as [string, string][] },
      { nombre: "16 GB", datos: [["GPU", "10 núcleos"]] as [string, string][] },
    ];
    expect(configuracionDe(ambiguas, { memoria: "16GB", storage: "512GB" })).toBeNull();
  });

  it("también lee el texto de configuración de la variante", () => {
    const watch = [
      {
        nombre: "46 mm · GPS + Cellular",
        datos: [["Conexión", "eSIM"]] as [string, string][],
      },
      { nombre: "46 mm · GPS", datos: [["Conexión", "Solo GPS"]] as [string, string][] },
    ];
    expect(
      configuracionDe(watch, { storage: "46mm", configuracion: "GPS + Cellular" })
        ?.datos[0][1]
    ).toBe("eSIM");
  });
});
