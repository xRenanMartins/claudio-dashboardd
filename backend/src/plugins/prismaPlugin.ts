import fp from "fastify-plugin";
import type { FastifyInstance } from "fastify";
import { prisma } from "@/database/prisma";

export const prismaPlugin = fp(async (app: FastifyInstance) => {
  app.decorate("prisma", prisma);
  app.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
});

declare module "fastify" {
  interface FastifyInstance {
    prisma: typeof prisma;
  }
}

