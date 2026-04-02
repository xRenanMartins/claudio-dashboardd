import type { FastifyInstance } from "fastify";
import { AppError } from "@/shared/errors/AppError";
import { ClientesRepository } from "@/modules/clientes/repositories/clientes.repo";

export class ClientesService {
  private readonly repo: ClientesRepository;

  constructor(private readonly app: FastifyInstance) {
    this.repo = new ClientesRepository(app.prisma);
  }

  async list(input: { orgId: string; q?: string; skip: number; take: number; sort: "nome" | "createdAt"; order: "asc" | "desc" }) {
    const [items, total] = await this.repo.list(input);
    return { items, total };
  }

  async get(orgId: string, id: string) {
    const c = await this.repo.getById(orgId, id);
    if (!c) throw new AppError("Cliente não encontrado.", 404, "NOT_FOUND");
    return c;
  }

  async create(orgId: string, data: { nome: string; cpf?: string | null; tel?: string | null; email?: string | null; cidade?: string | null; uf?: string | null; obs?: string | null }) {
    return await this.repo.create(orgId, data);
  }

  async update(orgId: string, id: string, data: Partial<{ nome: string; cpf: string | null; tel: string | null; email: string | null; cidade: string | null; uf: string | null; obs: string | null }>) {
    const updated = await this.repo.update(orgId, id, data);
    if (!updated) throw new AppError("Cliente não encontrado.", 404, "NOT_FOUND");
    return updated;
  }

  async delete(orgId: string, id: string) {
    const res = await this.repo.delete(orgId, id);
    if (!res.count) throw new AppError("Cliente não encontrado.", 404, "NOT_FOUND");
    return { ok: true };
  }
}

