import { z } from "zod";
import { PaginationQuerySchema } from "@/shared/pagination";

export const CreateCompraBodySchema = z.object({
  data: z.string().datetime(),
  obraId: z.string().uuid(),
  etapaCronId: z.string().uuid().optional().nullable(),
  fornId: z.string().uuid().optional().nullable(),
  cat: z.string().min(1).max(80),
  desc: z.string().min(1).max(400),
  qtd: z.coerce.number().nonnegative().optional().nullable(),
  und: z.string().max(20).optional().nullable(),
  vunit: z.coerce.number().nonnegative().optional().nullable(),
  total: z.coerce.number().nonnegative(),
  forma: z.string().max(40).optional().nullable(),
  nf: z.string().max(80).optional().nullable(),
  obs: z.string().max(2000).optional().nullable(),
  pago: z.coerce.boolean().default(false),
});

export const UpdateCompraBodySchema = CreateCompraBodySchema.partial();

export const ListComprasQuerySchema = PaginationQuerySchema.extend({
  obraId: z.string().uuid().optional(),
  cat: z.string().max(80).optional(),
  pago: z.enum(["pago", "aberto"]).optional(),
  q: z.string().max(200).optional(),
  sort: z.enum(["data", "createdAt"]).default("data"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

