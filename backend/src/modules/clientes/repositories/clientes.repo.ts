import type { PrismaClient } from "@prisma/client";

export class ClientesRepository {
  constructor(private readonly prisma: PrismaClient) {}

  list(params: { orgId: string; q?: string; skip: number; take: number; sort: "nome" | "createdAt"; order: "asc" | "desc" }) {
    const where = {
      orgId: params.orgId,
      ...(params.q
        ? {
            nome: { contains: params.q, mode: "insensitive" as const },
          }
        : {}),
    };

    return this.prisma.$transaction([
      this.prisma.cliente.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sort]: params.order },
      }),
      this.prisma.cliente.count({ where }),
    ]);
  }

  getById(orgId: string, id: string) {
    return this.prisma.cliente.findFirst({ where: { orgId, id } });
  }

  create(orgId: string, data: { nome: string; cpf?: string | null; tel?: string | null; email?: string | null; cidade?: string | null; uf?: string | null; obs?: string | null }) {
    return this.prisma.cliente.create({ data: { orgId, ...data } });
  }

  update(orgId: string, id: string, data: Partial<{ nome: string; cpf: string | null; tel: string | null; email: string | null; cidade: string | null; uf: string | null; obs: string | null }>) {
    return this.prisma.cliente
      .findFirst({ where: { orgId, id }, select: { id: true } })
      .then((row: { id: string } | null) => (row ? this.prisma.cliente.update({ where: { id: row.id }, data }) : null));
  }

  delete(orgId: string, id: string) {
    return this.prisma.cliente.deleteMany({ where: { orgId, id } });
  }
}

