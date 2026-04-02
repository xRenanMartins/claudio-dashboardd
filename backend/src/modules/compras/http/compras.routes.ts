import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { validate } from "@/shared/http/validate";
import { toSkipTake } from "@/shared/pagination";
import { ComprasService } from "@/modules/compras/services/compras.service";
import { CreateCompraBodySchema, ListComprasQuerySchema, UpdateCompraBodySchema } from "@/modules/compras/dtos/compras.dtos";

export async function comprasRoutes(app: FastifyInstance) {
  const svc = new ComprasService(app);

  app.addHook("preHandler", async (req) => app.requireAuth(req));

  app.get("/", async (req) => {
    const { query } = validate(z.object({ query: ListComprasQuerySchema }), req);
    const { skip, take } = toSkipTake(query);
    const pago = query.pago ? query.pago === "pago" : undefined;
    const { items, total } = await svc.list({
      orgId: req.user.orgId,
      obraId: query.obraId,
      cat: query.cat,
      pago,
      q: query.q,
      skip,
      take,
      sort: query.sort,
      order: query.order,
    });
    return { items, total, page: query.page, pageSize: query.pageSize };
  });

  app.get("/:id", async (req) => {
    const { params } = validate(z.object({ params: z.object({ id: z.string().uuid() }) }), req);
    return await svc.get(req.user.orgId, params.id);
  });

  app.post("/", async (req, reply) => {
    const { body } = validate(z.object({ body: CreateCompraBodySchema }), req);
    const created = await svc.create(req.user.orgId, body);
    return reply.status(201).send(created);
  });

  app.patch("/:id", async (req) => {
    const { params, body } = validate(z.object({ params: z.object({ id: z.string().uuid() }), body: UpdateCompraBodySchema }), req);
    return await svc.update(req.user.orgId, params.id, body);
  });

  app.delete("/:id", async (req) => {
    const { params } = validate(z.object({ params: z.object({ id: z.string().uuid() }) }), req);
    return await svc.delete(req.user.orgId, params.id);
  });
}

