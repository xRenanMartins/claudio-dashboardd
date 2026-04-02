import { z } from "zod";
import { PaginationQuerySchema } from "@/shared/pagination";

export const ClienteSchema = z.object({
  id: z.string().uuid(),
  nome: z.string(),
  cpf: z.string().optional().nullable(),
  tel: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  cidade: z.string().optional().nullable(),
  uf: z.string().optional().nullable(),
  obs: z.string().optional().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const CreateClienteBodySchema = z.object({
  nome: z.string().min(1).max(200),
  cpf: z.string().max(32).optional().nullable(),
  tel: z.string().max(32).optional().nullable(),
  email: z.string().email().max(320).optional().nullable(),
  cidade: z.string().max(120).optional().nullable(),
  uf: z.string().max(10).optional().nullable(),
  obs: z.string().max(2000).optional().nullable(),
});

export const UpdateClienteBodySchema = CreateClienteBodySchema.partial();

export const ListClientesQuerySchema = PaginationQuerySchema.extend({
  q: z.string().max(200).optional(),
  sort: z.enum(["nome", "createdAt"]).default("nome"),
  order: z.enum(["asc", "desc"]).default("asc"),
});

