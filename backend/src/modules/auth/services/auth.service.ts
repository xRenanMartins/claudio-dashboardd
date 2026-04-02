import bcrypt from "bcryptjs";
import type { Prisma, PrismaClient } from "@prisma/client";
import { AppError } from "@/shared/errors/AppError";

type JwtSigner = { sign: (payload: { sub: string; orgId: string; role: string }) => string };

export class AuthService {
  constructor(
    private readonly deps: {
      prisma: PrismaClient;
      jwt: JwtSigner;
    }
  ) {}

  async register(input: { name?: string; email: string; password: string; orgName?: string }) {
    const exists = await this.deps.prisma.user.findUnique({ where: { email: input.email } });
    if (exists) throw new AppError("Email já está em uso.", 409, "EMAIL_TAKEN");

    const passwordHash = await bcrypt.hash(input.password, 12);

    const orgName = input.orgName?.trim() || "Minha Empresa";

    const result = await this.deps.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const org = await tx.org.create({ data: { name: orgName } });
      const user = await tx.user.create({
        data: {
          email: input.email,
          passwordHash,
          name: input.name?.trim() || null,
          orgMemberships: {
            create: { orgId: org.id, role: "admin" },
          },
        },
      });
      return { org, user };
    });

    const token = this.deps.jwt.sign({ sub: result.user.id, orgId: result.org.id, role: "admin" });
    return { token, user: { id: result.user.id, email: result.user.email, name: result.user.name }, org: { id: result.org.id, name: result.org.name } };
  }

  async login(input: { email: string; password: string }) {
    const user = await this.deps.prisma.user.findUnique({ where: { email: input.email } });
    if (!user) throw new AppError("Credenciais inválidas.", 401, "INVALID_CREDENTIALS");

    const ok = await bcrypt.compare(input.password, user.passwordHash);
    if (!ok) throw new AppError("Credenciais inválidas.", 401, "INVALID_CREDENTIALS");

    const member = await this.deps.prisma.orgMember.findFirst({ where: { userId: user.id } });
    if (!member) throw new AppError("Usuário sem organização.", 403, "NO_ORG");

    const token = this.deps.jwt.sign({ sub: user.id, orgId: member.orgId, role: member.role });
    return { token, user: { id: user.id, email: user.email, name: user.name }, orgId: member.orgId, role: member.role };
  }
}

