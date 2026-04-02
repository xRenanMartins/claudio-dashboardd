import type { FastifyInstance } from "fastify";
import { AppError } from "@/shared/errors/AppError";
import { ObrasRepository } from "@/modules/obras/repositories/obras.repo";

export class ObrasService {
  private readonly repo: ObrasRepository;

  constructor(private readonly app: FastifyInstance) {
    this.repo = new ObrasRepository(app.prisma);
  }

  async list(input: {
    orgId: string;
    q?: string;
    status?: string;
    clienteId?: string;
    skip: number;
    take: number;
    sort: "createdAt" | "updatedAt" | "status";
    order: "asc" | "desc";
  }) {
    const [items, total] = await this.repo.list(input);
    return { items, total };
  }

  async get(orgId: string, id: string) {
    const obra = await this.repo.getById(orgId, id);
    if (!obra) throw new AppError("Obra não encontrada.", 404, "NOT_FOUND");
    return obra;
  }

  async create(orgId: string, data: any) {
    // validar existência do cliente evita FK error “vago”
    const cliente = await this.app.prisma.cliente.findFirst({ where: { orgId, id: data.clienteId }, select: { id: true } });
    if (!cliente) throw new AppError("Cliente inválido.", 400, "INVALID_CLIENTE");
    return await this.repo.create(orgId, data);
  }

  async update(orgId: string, id: string, data: any) {
    if (data.clienteId) {
      const cliente = await this.app.prisma.cliente.findFirst({ where: { orgId, id: data.clienteId }, select: { id: true } });
      if (!cliente) throw new AppError("Cliente inválido.", 400, "INVALID_CLIENTE");
    }
    const updated = await this.repo.update(orgId, id, data);
    if (!updated) throw new AppError("Obra não encontrada.", 404, "NOT_FOUND");
    return updated;
  }

  async delete(orgId: string, id: string) {
    const res = await this.repo.delete(orgId, id);
    if (!res.count) throw new AppError("Obra não encontrada.", 404, "NOT_FOUND");
    return { ok: true };
  }
}

