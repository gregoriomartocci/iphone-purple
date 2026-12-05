import { describe, expect, it } from "vitest";
import { telefonoLegible, textoDelAviso, type Consulta } from "@/lib/aviso-consulta";

const base: Consulta = {
  codigo: "BE6F0A",
  equipo: "iPhone 14 · 128GB · Seminuevo A+",
  colores: ["Midnight", "Blue"],
  slug: "iphone-14",
  proveedor: "Provetech",
  telefono: "5491100000000",
  ultimaLista: "2026-12-04T12:00:00Z",
  diasDesdeLista: 1,
  costoUsd: 360,
  precioUsd: 389,
  precioArs: 690000,
  gananciaUsd: 29,
  margenPct: 8.1,
  stock: 1,
};

describe("aviso de consulta", () => {
  it("dice a quién pedírselo, cuánto ganamos y el color que pidió el cliente", () => {
    const texto = textoDelAviso(base, {
      cliente: "Juan",
      pedido:
        "Quería consultar disponibilidad del iPhone 14 (128GB · Blue · Seminuevo A+)",
      sitio: "https://iphonepurple.com.ar",
    });
    expect(texto).toContain("Pedíselo a Provetech");
    expect(texto).toContain("iPhone 14 · 128GB · Blue · Seminuevo A+");
    expect(texto).toContain("Ganancia US$");
    expect(texto).toContain("margen 8,1 %");
    expect(texto).toContain("👤 *Cliente*\nJuan");
    expect(texto).toContain("https://wa.me/5491100000000");
    expect(texto).toContain("https://iphonepurple.com.ar/admin/c/BE6F0A");
  });

  it("avisa si la lista del proveedor es vieja y si falta su número", () => {
    const texto = textoDelAviso(
      { ...base, telefono: null, diasDesdeLista: 30 },
      { sitio: "https://iphonepurple.com.ar" }
    );
    expect(texto).toContain("hace 30 días");
    expect(texto).toContain("Falta su número para pedidos");
  });

  it("presenta al cliente: agenda, número, historia y lo que consultó antes", () => {
    const texto = textoDelAviso(base, {
      cliente: {
        nombre: "Juancito",
        agenda: "Juan Pérez",
        telefono: "5492215551234",
        mensajesPrevios: 12,
        desde: "2026-10-03T12:00:00Z",
        consultasPrevias: ["iPhone 13 128GB"],
        fecha: "2026-12-05T13:42:00Z",
      },
      sitio: "https://iphonepurple.com.ar",
    });
    expect(texto).toContain("Juan Pérez (en WhatsApp: Juancito)");
    expect(texto).toContain("+54 9 221 555-1234");
    expect(texto).toContain("Ya escribió 12 mensajes desde el 3/10/2026");
    expect(texto).toContain("Antes consultó: iPhone 13 128GB");
  });

  it("sin datos del cliente lo dice sin inventar", () => {
    const texto = textoDelAviso(base, { cliente: {}, sitio: "https://x" });
    expect(texto).toContain("Sin nombre en WhatsApp");
    expect(texto).toContain("Número oculto por WhatsApp");
    expect(texto).toContain("Primera vez que escribe");
  });

  it("formatea teléfonos argentinos", () => {
    expect(telefonoLegible("5492215551234")).toBe("+54 9 221 555-1234");
    expect(telefonoLegible("5491155861341")).toBe("+54 9 11 5586-1341");
  });
});
