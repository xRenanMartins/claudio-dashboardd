import type { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { AppError } from "@/shared/errors/AppError";

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((err: FastifyError | Error, _req: FastifyRequest, reply: FastifyReply) => {
    if (err instanceof ZodError) {
      return reply.status(400).send({
        error: "VALIDATION_ERROR",
        issues: err.issues,
      });
    }

    if (err instanceof AppError) {
      return reply.status(err.statusCode).send({ error: err.code, message: err.message });
    }

    // Prisma errors can be added here (e.g. unique violation → 409)
    app.log.error({ err }, "Unhandled error");
    return reply.status(500).send({ error: "INTERNAL_SERVER_ERROR" });
  });
}

