import { z } from "zod";
import { PaginationQuerySchema } from "@/shared/pagination";

export const CreateLancamentoBodySchema = z.object({
  data: z.string().datetime(),
  tipo: z.enum(["receita", "despesa"]),
  cat: z.string().min(1).max(80),
  desc: z.string().min(1).max(400),
  valor: z.coerce.number().nonnegative(),
  obraId: z.string().uuid(),
  status: z.enum(["recebido", "pago", "previsto", "cancelado"]),
});

export const UpdateLancamentoBodySchema = CreateLancamentoBodySchema.partial();

export const ListLancamentosQuerySchema = PaginationQuerySchema.extend({
  tipo: z.enum(["receita", "despesa"]).optional(),
  status: z.enum(["recebido", "pago", "previsto", "cancelado"]).optional(),
  obraId: z.string().uuid().optional(),
  q: z.string().max(200).optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  sort: z.enum(["data", "createdAt"]).default("data"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

