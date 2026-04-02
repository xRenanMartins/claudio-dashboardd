import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { validate } from "@/shared/http/validate";
import { toSkipTake } from "@/shared/pagination";
import { ClientesService } from "@/modules/clientes/services/clientes.service";
import { CreateClienteBodySchema, ListClientesQuerySchema, UpdateClienteBodySchema } from "@/modules/clientes/dtos/clientes.dtos";

export async function clientesRoutes(app: FastifyInstance) {
  const svc = new ClientesService(app);

  app.addHook("preHandler", async (req) => app.requireAuth(req));

  app.get("/", async (req) => {
    const { query } = validate(z.object({ query: ListClientesQuerySchema }), req);
    const { skip, take } = toSkipTake(query);
    const { items, total } = await svc.list({
      orgId: req.user.orgId,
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
    const { body } = validate(z.object({ body: CreateClienteBodySchema }), req);
    const created = await svc.create(req.user.orgId, body);
    return reply.status(201).send(created);
  });

  app.patch("/:id", async (req) => {
    const { params, body } = validate(
      z.object({ params: z.object({ id: z.string().uuid() }), body: UpdateClienteBodySchema }),
      req
    );
    return await svc.update(req.user.orgId, params.id, body);
  });

  app.delete("/:id", async (req) => {
    const { params } = validate(z.object({ params: z.object({ id: z.string().uuid() }) }), req);
    return await svc.delete(req.user.orgId, params.id);
  });
}

