import { describe, expect, it } from "vitest";
import {
  coincidenciaEnCatalogo,
  listasParaImportar,
  planificarPublicacion,
  listasAceptadas,
  sumarListasVigentes,
} from "@/lib/whatsapp/plan";
import { skuDe, ultimaPorEquipo } from "@/lib/whatsapp/sincronizar";
import type { ChatWhatsapp, MensajeWhatsapp } from "@/lib/whatsapp/sincronizar";
import type { ParsedRow, Supplier } from "@/types";

const LISTA = "iPhone 15 Pro 256 900\niPhone 14 128 650\niPad Air 480";
const DOLAR = 1200;

function fila(p: Partial<ParsedRow> = {}): ParsedRow {
  return {
    brand: "Apple",
    model: "iPhone 15 Pro",
    storage: "256GB",
    color: null,
    category: "celular",
    grade: "sellado",
    authenticity: "original",
    batteryHealth: null,
    currency: "USD",
    cost: 900,
    quantity: 1,
    notes: null,
    ...p,
  };
}

function proveedor(p: Partial<Supplier> = {}): Supplier {
  return {
    id: "prov-1",
    name: "Apple Touch mayorista",
    phone: "5492211234567",
    defaultMarginPct: 10,
    isActive: true,
    ...p,
  };
}

function mensaje(p: Partial<MensajeWhatsapp> = {}): MensajeWhatsapp {
  return {
    fecha: "2026-10-30T10:00:00Z",
    mio: false,
    texto: LISTA,
    autor: "5492211234567",
    ...p,
  };
}

function chat(p: Partial<ChatWhatsapp> = {}): ChatWhatsapp {
  return {
    jid: "5492211234567@s.whatsapp.net",
    nombre: "Apple Touch",
    telefono: "5492211234567",
    grupo: false,
    mensajes: [],
    ...p,
  };
}

const nunca = () => null;

describe("listasParaImportar", () => {
  it("devuelve una sola lista por proveedor, la más nueva", () => {
    const listas = listasParaImportar(
      [
        chat({
          mensajes: [
            mensaje({ fecha: "2026-10-28T10:00:00Z" }),
            mensaje({ fecha: "2026-10-30T10:00:00Z" }),
          ],
        }),
      ],
      [proveedor()],
      nunca
    );

    expect(listas).toHaveLength(1);
    expect(listas[0].mensaje.fecha).toBe("2026-10-30T10:00:00Z");
  });

  /**
   * El caso que justifica juntar por proveedor antes de elegir: mandó la lista
   * al grupo y la corrigió por privado. Mirando cada chat por separado se
   * importarían las dos, y competirían entre sí con datos de la misma persona.
   */
  it("unifica al proveedor que escribió en el grupo y después por privado", () => {
    const listas = listasParaImportar(
      [
        chat({
          jid: "12036-99@g.us",
          nombre: "comunidad iCell Oeste",
          grupo: true,
          mensajes: [mensaje({ fecha: "2026-10-30T10:00:00Z" })],
        }),
        chat({
          nombre: "Fran privado",
          mensajes: [mensaje({ fecha: "2026-10-30T11:00:00Z" })],
        }),
      ],
      [proveedor()],
      nunca
    );

    expect(listas).toHaveLength(1);
    expect(listas[0].mensaje.fecha).toBe("2026-10-30T11:00:00Z");
    expect(listas[0].chat).toBe("Fran privado");
  });

  it("no vuelve a pagar por una lista ya importada", () => {
    const listas = listasParaImportar(
      [chat({ mensajes: [mensaje({ fecha: "2026-10-30T10:00:00Z" })] })],
      [proveedor()],
      () => "2026-10-30T12:00:00Z"
    );

    expect(listas).toEqual([]);
  });

  it("ignora a quien no está cargado como proveedor", () => {
    const listas = listasParaImportar(
      [chat({ mensajes: [mensaje({ autor: "5491199999999" })] })],
      [proveedor()],
      nunca
    );

    expect(listas).toEqual([]);
  });

  it("ignora la charla que no tiene forma de lista", () => {
    const listas = listasParaImportar(
      [chat({ mensajes: [mensaje({ texto: "buen día, después te paso" })] })],
      [proveedor()],
      nunca
    );

    expect(listas).toEqual([]);
  });
});

describe("planificarPublicacion", () => {
  it("aplica el margen del proveedor sobre su costo", () => {
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor({ defaultMarginPct: 10 }),
          filas: [fila({ cost: 900 })],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );

    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].precioUsd).toBe(990);
    expect(plan.frenadas).toEqual([]);
  });

  /**
   * Lo central del cruce: gana el costo más bajo, pero el margen que se aplica
   * es el del proveedor que ganó. Tomar el del otro publicaría un precio que
   * nadie decidió.
   */
  it("elige el costo más bajo y le aplica el margen de ese proveedor", () => {
    const barato = proveedor({
      id: "prov-2",
      name: "Mundo Wholesale",
      phone: "5491176543210",
      defaultMarginPct: 30,
    });

    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor({ defaultMarginPct: 10 }),
          filas: [fila({ cost: 900 })],
          filasAnteriores: [],
        },
        { proveedor: barato, filas: [fila({ cost: 800 })], filasAnteriores: [] },
      ],
      DOLAR
    );

    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].proveedor.id).toBe("prov-2");
    expect(plan.publicar[0].precioUsd).toBe(1040); // 800 * 1.30, no 800 * 1.10
  });

  /**
   * El caso más peligroso de todos. Un costo con un dígito de menos es el más
   * barato, así que ganaría la comparación justamente por estar mal, y el
   * equipo se publicaría regalado con el aviso colgado al costado.
   */
  it("una lista con avisos no compite por el mejor precio", () => {
    const anteriores = Array.from({ length: 10 }, (_, i) =>
      fila({ model: `iPhone ${i}`, cost: 900 })
    );

    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor({ id: "prov-sospechoso", phone: "5491176543210" }),
          // 90 en vez de 900: un dígito de menos.
          filas: [fila({ cost: 90 })],
          filasAnteriores: anteriores,
        },
        {
          proveedor: proveedor({ defaultMarginPct: 10 }),
          filas: [fila({ cost: 900 })],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );

    expect(plan.frenadas.map((f) => f.proveedor.id)).toEqual(["prov-sospechoso"]);
    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].proveedor.id).toBe("prov-1");
    expect(plan.publicar[0].fila.cost).toBe(900);
  });

  it("informa los dos motivos juntos cuando la lista es corta y además tiene un salto", () => {
    const anteriores = Array.from({ length: 20 }, (_, i) =>
      fila({ model: `iPhone ${i}`, cost: 900 })
    );

    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila({ model: "iPhone 0", cost: 90 })],
          filasAnteriores: anteriores,
        },
      ],
      DOLAR
    );

    const motivos = plan.frenadas[0].revisiones.map((r) => r.motivo);
    expect(motivos).toContain("lista-corta");
    expect(motivos).toContain("salto-de-precio");
  });

  it("pone en cero lo que el proveedor dejó de ofrecer", () => {
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila({ model: "iPhone 15 Pro" })],
          filasAnteriores: [
            fila({ model: "iPhone 15 Pro" }),
            fila({ model: "iPhone 13" }),
          ],
        },
      ],
      DOLAR
    );

    expect(plan.sinStock).toHaveLength(1);
    expect(plan.sinStock[0]).toContain("iphone 13");
  });

  /**
   * Una lista frenada no dice nada sobre qué dejó de estar. Tratarla como si
   * lo dijera pondría en cero todo el catálogo de ese proveedor por un precio
   * raro en un solo renglón.
   */
  it("no pone nada en cero por culpa de una lista frenada", () => {
    const anteriores = Array.from({ length: 10 }, (_, i) =>
      fila({ model: `iPhone ${i}`, cost: 900 })
    );

    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila({ model: "iPhone 0", cost: 90 })],
          filasAnteriores: anteriores,
        },
      ],
      DOLAR
    );

    expect(plan.frenadas).toHaveLength(1);
    expect(plan.sinStock).toEqual([]);
  });

  /**
   * Sin convertir, el mismo equipo ofrecido en dólares y en pesos se publicaría
   * dos veces con dos precios distintos, porque la comparación de costos no
   * cruza monedas. Acá hay cotización, así que se compara en dólares.
   */
  it("no publica dos veces el mismo equipo ofrecido en monedas distintas", () => {
    const enPesos = proveedor({
      id: "prov-pesos",
      phone: "5491176543210",
      defaultMarginPct: 10,
    });

    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila({ cost: 900, currency: "USD" })],
          filasAnteriores: [],
        },
        // 1.020.000 / 1200 = 850 dólares: más barato que los 900 del otro.
        {
          proveedor: enPesos,
          filas: [fila({ cost: 1_020_000, currency: "ARS" })],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );

    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].proveedor.id).toBe("prov-pesos");
    // El costo que se marca es el que el proveedor escribió, en su moneda.
    expect(plan.publicar[0].fila.currency).toBe("ARS");
    expect(plan.publicar[0].fila.cost).toBe(1_020_000);
    expect(plan.publicar[0].precioUsd).toBe(935); // 850 * 1.10
  });

  it("con las manos vacías no inventa nada", () => {
    expect(planificarPublicacion([], DOLAR)).toEqual({
      publicar: [],
      frenadas: [],
      apartados: [],
      sinStock: [],
    });
  });
});

describe("listas por partes", () => {
  it("une los mensajes de una tanda, pero no los de otro día", () => {
    const listas = listasParaImportar(
      [
        chat({
          mensajes: [
            mensaje({ fecha: "2026-11-03T13:09:00Z", texto: `AYER\n${LISTA}` }),
            mensaje({ fecha: "2026-11-04T13:09:00Z", texto: `IPHONE\n${LISTA}` }),
            mensaje({ fecha: "2026-11-04T13:10:00Z", texto: `SAMSUNG\n${LISTA}` }),
          ],
        }),
      ],
      [proveedor()],
      () => null
    );

    expect(listas).toHaveLength(1);
    expect(listas[0].mensaje.texto).toContain("IPHONE");
    expect(listas[0].mensaje.texto).toContain("SAMSUNG");
    expect(listas[0].mensaje.texto).not.toContain("AYER");
  });
});

describe("coincidenciaEnCatalogo", () => {
  const f = fila({ model: "iPhone 15", storage: "128GB", grade: "a" });

  it("distingue producto nuevo, variante nueva y actualización", () => {
    expect(coincidenciaEnCatalogo(f, new Set(), new Map())).toEqual({
      tipo: "producto-nuevo",
    });
    expect(coincidenciaEnCatalogo(f, new Set(["iphone-15"]), new Map())).toEqual({
      tipo: "variante-nueva",
    });
    expect(
      coincidenciaEnCatalogo(f, new Set(["iphone-15"]), new Map([[skuDe(f), 1_000_000]]))
    ).toEqual({ tipo: "actualiza", precioActual: 1_000_000 });
  });
});

describe("ultimaPorEquipo", () => {
  it("una corrección vale aunque el precio anterior fuera más bajo", () => {
    const r = ultimaPorEquipo([fila({ cost: 700 }), fila({ cost: 720 })]);
    expect(r).toHaveLength(1);
    expect(r[0].cost).toBe(720);
  });
});

describe("sumarListasVigentes", () => {
  it("una lista nueva más cara no le gana a un precio ya publicado", () => {
    const caro = proveedor({ id: "caro" });
    const barato = proveedor({ id: "barato" });
    const plan = planificarPublicacion(
      sumarListasVigentes(
        [{ proveedor: caro, filas: [fila({ cost: 900 })], filasAnteriores: [] }],
        [caro, barato],
        (id) => (id === "barato" ? [fila({ cost: 800 })] : undefined)
      ),
      DOLAR
    );

    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].proveedor.id).toBe("barato");
  });

  it("no suma a un proveedor desactivado", () => {
    const r = sumarListasVigentes([], [proveedor({ isActive: false })], () => [fila()]);
    expect(r).toEqual([]);
  });
});

describe("listasAceptadas", () => {
  it("deja afuera solo las listas frenadas", () => {
    const buena = proveedor({ id: "buena" });
    const frenada = proveedor({ id: "frenada" });
    const lista = (p: typeof buena) => ({
      proveedor: p,
      filas: [fila()],
      filasAnteriores: [],
    });

    const r = listasAceptadas(
      [lista(buena), lista(frenada)],
      [{ proveedor: frenada, revisiones: [] }]
    );

    expect(r.map((i) => i.proveedor.id)).toEqual(["buena"]);
  });
});

describe("costo imposible", () => {
  it("aparta la notebook a USD 27 y publica el resto de la lista", () => {
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [
            fila(),
            fila({
              model: "MacBook Air 15 M5",
              storage: "512GB",
              category: "notebook",
              cost: 27,
            }),
          ],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );
    expect(plan.publicar.map((p) => p.fila.model)).toEqual(["iPhone 15 Pro"]);
    expect(plan.apartados).toHaveLength(1);
    expect(plan.apartados[0].motivo).toContain("USD 27");
    expect(plan.frenadas).toHaveLength(0);
  });

  it("no deja que el costo imposible le gane al de otro proveedor", () => {
    const mac = {
      model: "MacBook Air 15 M5",
      storage: "512GB",
      category: "notebook" as const,
    };
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila({ ...mac, cost: 27 })],
          filasAnteriores: [],
        },
        {
          proveedor: proveedor({ id: "prov-2", name: "Otro" }),
          filas: [fila({ ...mac, cost: 1500 })],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );
    expect(plan.publicar).toHaveLength(1);
    expect(plan.publicar[0].costoUsd).toBe(1500);
  });

  it("no pone en cero el equipo apartado que ya estaba", () => {
    const mac = {
      model: "MacBook Air 15 M5",
      storage: "512GB",
      category: "notebook" as const,
    };
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [fila(), fila({ ...mac, cost: 27 })],
          filasAnteriores: [fila(), fila({ ...mac, cost: 1400 })],
        },
      ],
      DOLAR
    );
    expect(plan.sinStock).toHaveLength(0);
  });

  it("deja pasar accesorios baratos y réplicas", () => {
    const plan = planificarPublicacion(
      [
        {
          proveedor: proveedor(),
          filas: [
            fila({ model: "Cable USB-C", storage: "", category: "accesorio", cost: 8 }),
            fila({
              model: "AirPods Max",
              storage: "",
              category: "audio",
              authenticity: "replica",
              cost: 20,
            }),
          ],
          filasAnteriores: [],
        },
      ],
      DOLAR
    );
    expect(plan.apartados).toHaveLength(0);
    expect(plan.publicar).toHaveLength(2);
  });
});
