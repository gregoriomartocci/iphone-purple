"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/server";
import { requireAdmin, type ActionResult } from "@/lib/admin/publicar";

const EstadoSchema = z.object({
  id: z.uuid(),
  estado: z.enum(["nueva", "consultada", "vendida", "perdida"]),
});

/** Marca en qué quedó una consulta: consultada al proveedor, vendida o perdida. */
export async function cambiarEstadoConsultaAction(
  input: z.input<typeof EstadoSchema>
): Promise<ActionResult> {
  if (!(await requireAdmin())) return { ok: false, error: "No autorizado" };
  const parsed = EstadoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Datos inválidos" };
  const { error } = await createAdminClient()
    .from("consultas")
    .update({ estado: parsed.data.estado })
    .eq("id", parsed.data.id);
  if (error) return { ok: false, error: "No se pudo guardar el estado." };
  revalidatePath("/admin/consultas");
  return { ok: true };
}
