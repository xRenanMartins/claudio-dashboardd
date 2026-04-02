import { z } from "zod";
import type { FastifyRequest } from "fastify";

export function validate<TSchema extends z.ZodTypeAny>(schema: TSchema, req: FastifyRequest): z.infer<TSchema> {
  const data = {
    body: req.body,
    query: req.query,
    params: req.params,
    headers: req.headers,
  };
  return schema.parse(data);
}

