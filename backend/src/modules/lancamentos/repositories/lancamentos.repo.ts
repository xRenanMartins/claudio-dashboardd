import type { PrismaClient } from "@prisma/client";

export class LancamentosRepository {
  constructor(private readonly prisma: PrismaClient) {}

  list(params: {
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
    const where = {
      orgId: params.orgId,
      ...(params.tipo ? { tipo: params.tipo } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.obraId ? { obraId: params.obraId } : {}),
      ...(params.q
        ? {
            desc: { contains: params.q, mode: "insensitive" as const },
          }
        : {}),
      ...(params.from || params.to
        ? {
            data: {
              ...(params.from ? { gte: params.from } : {}),
              ...(params.to ? { lte: params.to } : {}),
            },
          }
        : {}),
    };

    return this.prisma.$transaction([
      this.prisma.lancamento.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sort]: params.order },
        include: {
          obra: { select: { id: true, nome: true, cliente: { select: { id: true, nome: true } } } },
        },
      }),
      this.prisma.lancamento.count({ where }),
      this.prisma.lancamento.aggregate({
        where,
        _sum: { valor: true },
      }),
    ]);
  }

  getById(orgId: string, id: string) {
    return this.prisma.lancamento.findFirst({
      where: { orgId, id },
      include: { obra: { select: { id: true, nome: true, cliente: { select: { id: true, nome: true } } } } },
    });
  }

  create(orgId: string, data: any) {
    return this.prisma.lancamento.create({ data: { orgId, ...data } });
  }

  update(orgId: string, id: string, data: any) {
    return this.prisma.lancamento
      .findFirst({ where: { orgId, id }, select: { id: true } })
      .then((row: { id: string } | null) => (row ? this.prisma.lancamento.update({ where: { id: row.id }, data }) : null));
  }

  delete(orgId: string, id: string) {
    return this.prisma.lancamento.deleteMany({ where: { orgId, id } });
  }
}

