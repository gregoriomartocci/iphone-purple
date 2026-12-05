import { describe, expect, it } from "vitest";
import { codigoDe, normalizarCodigo } from "@/lib/codigo-consulta";

describe("código de consulta", () => {
  it("son los primeros seis caracteres del id, en mayúsculas", () => {
    expect(codigoDe("a3f9c1d2-0000-4000-8000-000000000000")).toBe("A3F9C1");
  });

  it("acepta el código como lo pegue la persona", () => {
    expect(normalizarCodigo(" #a3f9c1 ")).toBe("A3F9C1");
    expect(normalizarCodigo("(código A3F9C1)")).toBe("A3F9C1");
  });
});

describe("número para WhatsApp", () => {
  it("acepta números argentinos en cualquier formato", async () => {
    const { numeroParaWhatsapp } = await import("@/lib/codigo-consulta");
    expect(numeroParaWhatsapp("+54 9 221 571-3416")).toBe("5492215713416");
    expect(numeroParaWhatsapp("2215713416")).toBe("5492215713416");
  });

  it("descarta los identificadores internos de WhatsApp", async () => {
    const { numeroParaWhatsapp } = await import("@/lib/codigo-consulta");
    expect(numeroParaWhatsapp("210836270383258")).toBeNull();
    expect(numeroParaWhatsapp(null)).toBeNull();
  });
});
