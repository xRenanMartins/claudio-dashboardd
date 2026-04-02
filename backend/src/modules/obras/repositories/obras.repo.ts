import type { PrismaClient } from "@prisma/client";

export class ObrasRepository {
  constructor(private readonly prisma: PrismaClient) {}

  list(params: {
    orgId: string;
    q?: string;
    status?: string;
    clienteId?: string;
    skip: number;
    take: number;
    sort: "createdAt" | "updatedAt" | "status";
    order: "asc" | "desc";
  }) {
    const where = {
      orgId: params.orgId,
      ...(params.status ? { status: params.status } : {}),
      ...(params.clienteId ? { clienteId: params.clienteId } : {}),
      ...(params.q
        ? {
            OR: [
              { nome: { contains: params.q, mode: "insensitive" as const } },
              { cliente: { nome: { contains: params.q, mode: "insensitive" as const } } },
            ],
          }
        : {}),
    };

    return this.prisma.$transaction([
      this.prisma.obra.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sort]: params.order },
        include: {
          cliente: { select: { id: true, nome: true } },
          _count: { select: { compras: true, lancamentos: true, vistorias: true, etapasCron: true } },
        },
      }),
      this.prisma.obra.count({ where }),
    ]);
  }

  getById(orgId: string, id: string) {
    return this.prisma.obra.findFirst({
      where: { orgId, id },
      include: {
        cliente: { select: { id: true, nome: true } },
        vistorias: { orderBy: { dataLib: "asc" } },
        notas: { orderBy: { data: "desc" } },
        etapasCron: { orderBy: { dtPrevIni: "asc" } },
        formasEntrada: true,
      },
    });
  }

  create(orgId: string, data: any) {
    return this.prisma.obra.create({ data: { orgId, ...data } });
  }

  update(orgId: string, id: string, data: any) {
    return this.prisma.obra
      .findFirst({ where: { orgId, id }, select: { id: true } })
      .then((row: { id: string } | null) => (row ? this.prisma.obra.update({ where: { id: row.id }, data }) : null));
  }

  delete(orgId: string, id: string) {
    return this.prisma.obra.deleteMany({ where: { orgId, id } });
  }
}

