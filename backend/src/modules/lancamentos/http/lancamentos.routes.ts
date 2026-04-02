import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { validate } from "@/shared/http/validate";
import { toSkipTake } from "@/shared/pagination";
import { LancamentosService } from "@/modules/lancamentos/services/lancamentos.service";
import {
  CreateLancamentoBodySchema,
  ListLancamentosQuerySchema,
  UpdateLancamentoBodySchema,
} from "@/modules/lancamentos/dtos/lancamentos.dtos";

export async function lancamentosRoutes(app: FastifyInstance) {
  const svc = new LancamentosService(app);

  app.addHook("preHandler", async (req) => app.requireAuth(req));

  app.get("/", async (req) => {
    const { query } = validate(z.object({ query: ListLancamentosQuerySchema }), req);
    const { skip, take } = toSkipTake(query);
    const { items, total, sumValor } = await svc.list({
      orgId: req.user.orgId,
      tipo: query.tipo,
      status: query.status,
      obraId: query.obraId,
      q: query.q,
      from: query.from ? new Date(query.from) : undefined,
      to: query.to ? new Date(query.to) : undefined,
      skip,
      take,
      sort: query.sort,
      order: query.order,
    });
    return { items, total, sumValor, page: query.page, pageSize: query.pageSize };
  });

  app.get("/:id", async (req) => {
    const { params } = validate(z.object({ params: z.object({ id: z.string().uuid() }) }), req);
    return await svc.get(req.user.orgId, params.id);
  });

  app.post("/", async (req, reply) => {
    const { body } = validate(z.object({ body: CreateLancamentoBodySchema }), req);
    const created = await svc.create(req.user.orgId, body);
    return reply.status(201).send(created);
  });

  app.patch("/:id", async (req) => {
    const { params, body } = validate(
      z.object({ params: z.object({ id: z.string().uuid() }), body: UpdateLancamentoBodySchema }),
      req
    );
    return await svc.update(req.user.orgId, params.id, body);
  });

  app.delete("/:id", async (req) => {
    const { params } = validate(z.object({ params: z.object({ id: z.string().uuid() }) }), req);
    return await svc.delete(req.user.orgId, params.id);
  });
}

