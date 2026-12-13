import { describe, expect, it } from "vitest";
import {
  corridaAnterior,
  estadoDelCatalogo,
  proximaCorrida,
} from "@/lib/whatsapp/estado";

// Domingo 13/12/2026 18:00 en Argentina (21:00 UTC).
const DOMINGO = new Date("2026-12-13T21:00:00Z");
// Lunes 14/12/2026 12:00 en Argentina.
const LUNES_MEDIODIA = new Date("2026-12-14T15:00:00Z");

const corridaOk = (fecha: string) => ({
  fecha,
  ok: true,
  titulo: "Catálogo actualizado",
  resumen: "10 equipos al día",
});

describe("horario de la corrida automática", () => {
  it("el domingo, la próxima es el lunes 10:30", () => {
    expect(proximaCorrida(DOMINGO).toISOString()).toBe("2026-12-14T13:30:00.000Z");
  });

  it("el domingo, la anterior fue el sábado 10:30", () => {
    expect(corridaAnterior(DOMINGO).toISOString()).toBe("2026-12-12T13:30:00.000Z");
  });

  it("el lunes después de las 10:30, la próxima es el martes", () => {
    expect(proximaCorrida(LUNES_MEDIODIA).toISOString()).toBe("2026-12-15T13:30:00.000Z");
  });
});

describe("estadoDelCatalogo", () => {
  const base = {
    ahora: DOMINGO,
    lectorVinculado: true,
    ultimaCorrida: corridaOk("2026-12-12T13:31:00Z"),
  };

  it("verde cuando cada proveedor está publicado con su última lista", () => {
    const e = estadoDelCatalogo({
      ...base,
      proveedores: [
        {
          nombre: "TechDog",
          ultimaLista: "2026-12-12T10:00:00Z",
          ultimaPublicada: "2026-12-12T13:31:00.123+00:00",
        },
      ],
    });
    expect(e.nivel).toBe("verde");
    expect(e.proveedores[0].estado).toBe("al-dia");
  });

  it("amarillo y nombra al proveedor cuando mandó una lista más nueva", () => {
    const e = estadoDelCatalogo({
      ...base,
      proveedores: [
        {
          nombre: "Onpres.ar",
          ultimaLista: "2026-12-12T20:00:00Z",
          ultimaPublicada: null,
        },
        {
          nombre: "TechDog",
          ultimaLista: null,
          ultimaPublicada: "2026-12-12T13:31:00Z",
        },
      ],
    });
    expect(e.nivel).toBe("amarillo");
    expect(e.detalle).toContain("Onpres.ar");
    expect(e.proveedores.map((p) => p.estado)).toEqual(["pendiente", "sin-listas"]);
  });

  it("rojo cuando el lector está desvinculado", () => {
    const e = estadoDelCatalogo({ ...base, lectorVinculado: false, proveedores: [] });
    expect(e.nivel).toBe("rojo");
  });

  it("rojo cuando la corrida que tocaba no quedó registrada", () => {
    const e = estadoDelCatalogo({
      ...base,
      ultimaCorrida: corridaOk("2026-12-07T13:30:00Z"),
      proveedores: [],
    });
    expect(e.nivel).toBe("rojo");
    expect(e.titulo).toBe("La actualización automática no corrió");
  });

  it("sin ningún registro de corridas no acusa una corrida perdida", () => {
    const e = estadoDelCatalogo({ ...base, ultimaCorrida: null, proveedores: [] });
    expect(e.nivel).toBe("verde");
  });

  it("la última sincronización es la publicación más reciente", () => {
    const e = estadoDelCatalogo({
      ...base,
      proveedores: [
        { nombre: "A", ultimaLista: null, ultimaPublicada: "2026-11-04T21:37:27+00:00" },
        { nombre: "B", ultimaLista: null, ultimaPublicada: "2026-12-12T13:31:00Z" },
      ],
    });
    expect(e.ultimaSincronizacion).toBe("2026-12-12T13:31:00Z");
  });
});
