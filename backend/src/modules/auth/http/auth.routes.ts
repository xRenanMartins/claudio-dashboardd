import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { validate } from "@/shared/http/validate";
import { AuthService } from "@/modules/auth/services/auth.service";
import { LoginBodySchema, RegisterBodySchema } from "@/modules/auth/dtos/auth.dtos";

export async function authRoutes(app: FastifyInstance) {
  const svc = new AuthService({ prisma: app.prisma, jwt: app.jwt });

  app.post("/register", async (req, reply) => {
    const { body } = validate(z.object({ body: RegisterBodySchema }), req);
    const result = await svc.register(body);
    return reply.status(201).send(result);
  });

  app.post("/login", async (req) => {
    const { body } = validate(z.object({ body: LoginBodySchema }), req);
    return await svc.login(body);
  });

  app.get("/me", { preHandler: async (req) => app.requireAuth(req) }, async (req) => {
    const userId = req.user.sub;
    const user = await app.prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true, createdAt: true } });
    return { user, orgId: req.user.orgId, role: req.user.role };
  });
}

