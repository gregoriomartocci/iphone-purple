import { describe, expect, it } from "vitest";
import { armarListaClientes, lineasDeLista, precioLista } from "@/lib/lista-clientes";
import type { Product, Variant } from "@/types";

/** Lista de precios para clientes: qué entra, en qué orden y qué promete. */

function variant(o: Partial<Variant> = {}): Variant {
  return {
    id: "v1",
    productId: "p1",
    storage: "256GB",
    color: "Black",
    colorHex: "#000",
    grade: "sellado",
    authenticity: "original",
    batteryHealth: null,
    priceArs: 1_000_000,
    priceUsd: 1394.4,
    costUsd: 1291,
    stock: 1,
    sku: null,
    ...o,
  };
}

function product(o: Partial<Product> = {}): Product {
  return {
    id: "p1",
    name: "iPhone 18 Pro",
    slug: "iphone-18-pro",
    brand: "Apple",
    model: "iPhone 18 Pro",
    generation: 18,
    line: "pro",
    category: "celular",
    description: "",
    specs: {},
    images: [],
    variants: [variant()],
    isFeatured: false,
    createdAt: "2026-12-01T00:00:00Z",
    ...o,
  };
}

const opciones = { marcas: [], categorias: [], estado: "todos" as const, fecha: "5/12" };

const catalogo: Product[] = [
  product({
    variants: [
      variant({
        colores: [
          { nombre: "Burgundy", hex: "#800" },
          { nombre: "Glacier", hex: "#eef" },
        ],
      }),
      variant({ id: "v2", stock: 0, priceUsd: 1600 }),
      variant({ id: "v3", authenticity: "replica", priceUsd: 300 }),
    ],
  }),
  product({
    id: "p2",
    name: "iPhone 15 Pro",
    generation: 15,
    variants: [
      variant({
        id: "v4",
        grade: "a",
        batteryHealth: 91,
        color: "Natural",
        priceUsd: 643,
      }),
    ],
  }),
  product({
    id: "p3",
    name: "iPhone 16e",
    generation: null,
    variants: [variant({ id: "v5", priceUsd: 692 })],
  }),
  product({
    id: "p4",
    name: "Osmo Pocket 3",
    brand: "DJI",
    category: "accesorio",
    generation: null,
    variants: [variant({ id: "v6", storage: "—", color: "", priceUsd: 520 })],
  }),
];

describe("lista para clientes", () => {
  it("deja afuera lo que no tiene stock y las réplicas", () => {
    const ids = lineasDeLista(catalogo, opciones).map((l) => l.variante.id);
    expect(ids).not.toContain("v2");
    expect(ids).not.toContain("v3");
    expect(ids).toHaveLength(4);
  });

  it("filtra por marca y por estado", () => {
    const dji = lineasDeLista(catalogo, { ...opciones, marcas: ["dji"] });
    expect(dji.map((l) => l.producto.brand)).toEqual(["DJI"]);
    const seminuevos = lineasDeLista(catalogo, { ...opciones, estado: "seminuevos" });
    expect(seminuevos.map((l) => l.variante.id)).toEqual(["v4"]);
  });

  it("precios en dólares redondeados, con punto de miles", () => {
    expect(precioLista(1394.4)).toBe("USD 1.394");
  });

  it("junta los colores al mismo precio y muestra batería y grado en seminuevos", () => {
    const texto = armarListaClientes(catalogo, opciones);
    expect(texto).toContain("256GB · Burgundy / Glacier — *USD 1.394*");
    expect(texto).toContain(
      "*iPhone 15 Pro*\n▫️ 256GB · A · 🔋91% — *USD 643*\n      _Natural_"
    );
  });

  it("garantía oficial Apple solo si hay Apple sellado; 3 meses en seminuevos", () => {
    const texto = armarListaClientes(catalogo, opciones);
    expect(texto).toContain("Garantía oficial Apple de 1 año");
    expect(texto).toContain("Garantía de 3 meses con iPhone Purple");
    const soloDji = armarListaClientes(catalogo, { ...opciones, marcas: ["DJI"] });
    expect(soloDji).not.toContain("Apple de 1 año");
    expect(soloDji).not.toContain("3 meses");
    expect(soloDji).toContain("▫️ Único — *USD 520*");
  });

  it("lo más nuevo arriba, aunque al modelo le falte la generación", () => {
    const texto = armarListaClientes(catalogo, { ...opciones, estado: "sellados" });
    expect(texto.indexOf("iPhone 18 Pro")).toBeLessThan(texto.indexOf("iPhone 16e"));
  });

  it("siempre cierra con los medios de pago, y vacía si no entra nada", () => {
    expect(armarListaClientes(catalogo, opciones)).toContain(
      "💵 Efectivo en dólares o en pesos\n🏦 Transferencia en dólares o en pesos\n🪙 USDT"
    );
    expect(armarListaClientes(catalogo, { ...opciones, marcas: ["Sony"] })).toBe("");
  });
});
