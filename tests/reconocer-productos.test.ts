import { describe, expect, it } from "vitest";
import { huellaDelModelo, reconocerProductos } from "@/lib/whatsapp/nombres";
import type { ParsedRow } from "@/types";

function fila(model: string, category: ParsedRow["category"] = "notebook"): ParsedRow {
  return {
    brand: "X",
    model,
    storage: "512GB",
    color: null,
    category,
    grade: "sellado",
    authenticity: "original",
    batteryHealth: null,
    currency: "USD",
    cost: 900,
    quantity: 1,
    notes: null,
  };
}

const CATALOGO = [
  { nombre: "Acer Aspire AG15-72P-97RC", categoria: "notebook" },
  { nombre: "Asus Vivobook Go 15 E1504FA-WS51", categoria: "notebook" },
  { nombre: "Adaptador de corriente USB-C de 96 W", categoria: "accesorio" },
  { nombre: "MacBook Air 13 pulgadas (2019)", categoria: "notebook" },
  { nombre: "PlayStation 5", categoria: "consola" },
  { nombre: "Apple Watch Ultra 4 49mm (GPS)", categoria: "reloj" },
];
const reconocer = reconocerProductos(CATALOGO);

describe("reconocerProductos", () => {
  it("une por número de modelo aunque cambie el resto del nombre", () => {
    expect(reconocer(fila("Acer AG15-72P-97RC")).fila.model).toBe(
      "Acer Aspire AG15-72P-97RC"
    );
    expect(reconocer(fila("Asus Vivobook Go E1504FA-WS51")).fila.model).toBe(
      "Asus Vivobook Go 15 E1504FA-WS51"
    );
  });

  it("une cuando solo cambian palabras de relleno, unidades o el orden", () => {
    expect(
      reconocer(fila("Adaptador de corriente USB-C de 96W para MacBook", "accesorio"))
        .fila.model
    ).toBe("Adaptador de corriente USB-C de 96 W");
    expect(reconocer(fila('MacBook Air 13" (2019)')).fila.model).toBe(
      "MacBook Air 13 pulgadas (2019)"
    );
    expect(reconocer(fila("Apple Watch Ultra 4 (GPS) 49 mm", "reloj")).fila.model).toBe(
      "Apple Watch Ultra 4 49mm (GPS)"
    );
  });

  it("no une equipos distintos: la PS5 Pro no es la PS5", () => {
    const r = reconocer(fila("PlayStation 5 Pro", "consola"));
    expect(r.fila.model).toBe("PlayStation 5 Pro");
    expect(r.unidoA).toBeNull();
    expect(r.parecido).toBe("PlayStation 5");
  });

  it("no une entre categorías", () => {
    expect(reconocer(fila("Acer AG15-72P-97RC", "accesorio")).unidoA).toBeNull();
  });

  it("deja igual lo que ya se llama como en el catálogo", () => {
    const r = reconocer(fila("PlayStation 5", "consola"));
    expect(r).toEqual({ fila: r.fila, unidoA: null, parecido: null });
  });

  it("no une si hay dos candidatos", () => {
    const doble = reconocerProductos([
      { nombre: "Moto G17", categoria: "celular" },
      { nombre: "G17 Moto", categoria: "celular" },
    ]);
    expect(huellaDelModelo("Moto G17")).toBe(huellaDelModelo("G17 Moto"));
    expect(doble(fila("Moto (G17)", "celular")).unidoA).toBeNull();
  });
});

describe("huellaDelModelo", () => {
  it("ignora guiones sueltos, Dual SIM, Joystick y PS5 escrito largo", () => {
    expect(huellaDelModelo('Magic Keyboard para iPad Air 11" (M3 - M4)')).toBe(
      huellaDelModelo('Magic Keyboard para iPad Air de 11" (M3/M4)')
    );
    expect(huellaDelModelo("Motorola Moto G17 Dual SIM")).toBe(
      huellaDelModelo("Motorola Moto G17")
    );
    expect(huellaDelModelo("Joystick DualSense PS5")).toBe(
      huellaDelModelo("DualSense (PS5)")
    );
    expect(huellaDelModelo("PlayStation 5 Slim (lectora física)")).toBe(
      huellaDelModelo("PlayStation 5 Slim con lectora")
    );
    expect(huellaDelModelo("PlayStation 5 Pro")).not.toBe(
      huellaDelModelo("PlayStation 5")
    );
  });
});
