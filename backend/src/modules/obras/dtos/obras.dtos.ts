import { z } from "zod";
import { PaginationQuerySchema } from "@/shared/pagination";

export const CreateObraBodySchema = z.object({
  clienteId: z.string().uuid(),
  nome: z.string().max(200).optional().nullable(),
  endereco: z.string().max(250).optional().nullable(),
  cidade: z.string().max(120).optional().nullable(),
  uf: z.string().max(10).optional().nullable(),
  valorVenda: z.coerce.number().nonnegative().optional().nullable(),
  financCaixa: z.coerce.number().nonnegative().optional().nullable(),
  entrada: z.coerce.number().nonnegative().optional().nullable(),
  lote: z.coerce.number().nonnegative().optional().nullable(),
  contratoNum: z.string().max(80).optional().nullable(),
  contratoBanco: z.string().max(120).optional().nullable(),
  contratoAgente: z.string().max(120).optional().nullable(),
  contratoData: z.string().datetime().optional().nullable(),
  dataInicio: z.string().datetime().optional().nullable(),
  dataPrevFim: z.string().datetime().optional().nullable(),
  status: z.string().max(40).optional().nullable(),
});

export const UpdateObraBodySchema = CreateObraBodySchema.partial();

export const ListObrasQuerySchema = PaginationQuerySchema.extend({
  q: z.string().max(200).optional(),
  status: z.string().max(40).optional(),
  clienteId: z.string().uuid().optional(),
  sort: z.enum(["createdAt", "updatedAt", "status"]).default("updatedAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

