"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { cambiarEstadoConsultaAction } from "@/app/admin/consultas/acciones";
import { cn } from "@/lib/utils";

const ESTADOS = [
  { valor: "nueva", etiqueta: "Nueva" },
  { valor: "consultada", etiqueta: "Pedida al proveedor" },
  { valor: "vendida", etiqueta: "Vendida" },
  { valor: "perdida", etiqueta: "Perdida" },
] as const;

/** Botones para marcar en qué quedó la consulta. */
export function EstadoConsulta({ id, estado }: { id: string; estado: string }) {
  const [pendiente, empezar] = useTransition();
  return (
    <div className="flex flex-wrap gap-1.5">
      {ESTADOS.map((e) => (
        <button
          key={e.valor}
          type="button"
          disabled={pendiente || e.valor === estado}
          onClick={() =>
            empezar(async () => {
              const r = await cambiarEstadoConsultaAction({ id, estado: e.valor });
              if (!r.ok) toast.error(r.error);
            })
          }
          className={cn(
            "h-8 rounded-full border px-3 text-xs font-medium transition-colors",
            e.valor === estado
              ? "border-foreground bg-foreground text-background"
              : "border-line hover:border-foreground/40"
          )}
        >
          {e.etiqueta}
        </button>
      ))}
    </div>
  );
}
