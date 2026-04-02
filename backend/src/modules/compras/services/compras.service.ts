import type { FastifyInstance } from "fastify";
import { AppError } from "@/shared/errors/AppError";
import { ComprasRepository } from "@/modules/compras/repositories/compras.repo";

export class ComprasService {
  private readonly repo: ComprasRepository;

  constructor(private readonly app: FastifyInstance) {
    this.repo = new ComprasRepository(app.prisma);
  }

  async list(input: {
    orgId: string;
    obraId?: string;
    cat?: string;
    pago?: boolean;
    q?: string;
    skip: number;
    take: number;
    sort: "data" | "createdAt";
    order: "asc" | "desc";
  }) {
    const [items, total] = await this.repo.list(input);
    return { items, total };
  }

  async get(orgId: string, id: string) {
    const row = await this.repo.getById(orgId, id);
    if (!row) throw new AppError("Compra não encontrada.", 404, "NOT_FOUND");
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
    if (!updated) throw new AppError("Compra não encontrada.", 404, "NOT_FOUND");
    return updated;
  }

  async delete(orgId: string, id: string) {
    const res = await this.repo.delete(orgId, id);
    if (!res.count) throw new AppError("Compra não encontrada.", 404, "NOT_FOUND");
    return { ok: true };
  }
}

