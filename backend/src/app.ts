import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import sensible from "@fastify/sensible";
import { env } from "@/config/env";
import { prismaPlugin } from "@/plugins/prismaPlugin";
import { authPlugin } from "@/plugins/authPlugin";
import { registerErrorHandler } from "@/shared/http/errorHandler";
import { authRoutes } from "@/modules/auth/http/auth.routes";
import { clientesRoutes } from "@/modules/clientes/http/clientes.routes";
import { obrasRoutes } from "@/modules/obras/http/obras.routes";
import { comprasRoutes } from "@/modules/compras/http/compras.routes";
import { lancamentosRoutes } from "@/modules/lancamentos/http/lancamentos.routes";

export function buildApp() {
  const app = Fastify({
    logger: true,
    trustProxy: true,
  });

  app.register(helmet);
  app.register(cors, { origin: env.CORS_ORIGIN, credentials: true });
  app.register(rateLimit, { max: 200, timeWindow: "1 minute" });
  app.register(sensible);

  app.register(prismaPlugin);
  app.register(authPlugin);
  registerErrorHandler(app);

  app.get("/health", async () => ({ ok: true }));

  app.register(authRoutes, { prefix: "/auth" });
  app.register(clientesRoutes, { prefix: "/clientes" });
  app.register(obrasRoutes, { prefix: "/obras" });
  app.register(comprasRoutes, { prefix: "/compras" });
  app.register(lancamentosRoutes, { prefix: "/lancamentos" });

  return app;
}

