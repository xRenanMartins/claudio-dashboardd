import type { PrismaClient } from "@prisma/client";

export class ComprasRepository {
  constructor(private readonly prisma: PrismaClient) {}

  list(params: {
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
    const where = {
      orgId: params.orgId,
      ...(params.obraId ? { obraId: params.obraId } : {}),
      ...(params.cat ? { cat: params.cat } : {}),
      ...(params.pago !== undefined ? { pago: params.pago } : {}),
      ...(params.q
        ? {
            desc: { contains: params.q, mode: "insensitive" as const },
          }
        : {}),
    };

    return this.prisma.$transaction([
      this.prisma.compra.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sort]: params.order },
        include: {
          obra: { select: { id: true, nome: true, cliente: { select: { id: true, nome: true } } } },
          fornecedor: { select: { id: true, nome: true } },
        },
      }),
      this.prisma.compra.count({ where }),
    ]);
  }

  getById(orgId: string, id: string) {
    return this.prisma.compra.findFirst({
      where: { orgId, id },
      include: {
        obra: { select: { id: true, nome: true, cliente: { select: { id: true, nome: true } } } },
        fornecedor: { select: { id: true, nome: true } },
      },
    });
  }

  create(orgId: string, data: any) {
    return this.prisma.compra.create({ data: { orgId, ...data } });
  }

  update(orgId: string, id: string, data: any) {
    return this.prisma.compra
      .findFirst({ where: { orgId, id }, select: { id: true } })
      .then((row: { id: string } | null) => (row ? this.prisma.compra.update({ where: { id: row.id }, data }) : null));
  }

  delete(orgId: string, id: string) {
    return this.prisma.compra.deleteMany({ where: { orgId, id } });
  }
}

