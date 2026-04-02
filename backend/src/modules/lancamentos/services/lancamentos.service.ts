import type { FastifyInstance } from "fastify";
import { AppError } from "@/shared/errors/AppError";
import { LancamentosRepository } from "@/modules/lancamentos/repositories/lancamentos.repo";

export class LancamentosService {
  private readonly repo: LancamentosRepository;

  constructor(private readonly app: FastifyInstance) {
    this.repo = new LancamentosRepository(app.prisma);
  }

  async list(input: {
    orgId: string;
    tipo?: "receita" | "despesa";
    status?: "recebido" | "pago" | "previsto" | "cancelado";
    obraId?: string;
    q?: string;
    from?: Date;
    to?: Date;
    skip: number;
    take: number;
    sort: "data" | "createdAt";
    order: "asc" | "desc";
  }) {
    const [items, total, agg] = await this.repo.list(input);
    return { items, total, sumValor: agg._sum.valor ?? 0 };
  }

  async get(orgId: string, id: string) {
    const row = await this.repo.getById(orgId, id);
    if (!row) throw new AppError("Lançamento não encontrado.", 404, "NOT_FOUND");
    return row;
  }

  async create(orgId: string, data: any) {
    const obra = await this.app.prisma.obra.findFirst({ where: { orgId, id: data.obraId }, select: { id: true } });
    if (!obra) throw new AppError("Obra inválida.", 400, "INVALID_OBRA");
    return await this.repo.create(orgId, data);
  }

  async update(orgId: string, id: string, data: any) {
    if (data.obraId) {
      const obra = await this.app.prisma.obra.findFirst({ where: { orgId, id: data.obraId }, select: { id: true } });
      if (!obra) throw new AppError("Obra inválida.", 400, "INVALID_OBRA");
    }
    const updated = await this.repo.update(orgId, id, data);
    if (!updated) throw new AppError("Lançamento não encontrado.", 404, "NOT_FOUND");
    return updated;
  }

  async delete(orgId: string, id: string) {
    const res = await this.repo.delete(orgId, id);
    if (!res.count) throw new AppError("Lançamento não encontrado.", 404, "NOT_FOUND");
    return { ok: true };
  }
}

