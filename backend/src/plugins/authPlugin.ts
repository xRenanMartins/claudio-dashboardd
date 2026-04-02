import fp from "fastify-plugin";
import jwt from "@fastify/jwt";
import type { FastifyInstance } from "fastify";
import { env } from "@/config/env";

export type JwtPayload = {
  sub: string; // userId
  orgId: string;
  role: string;
};

export const authPlugin = fp(async (app: FastifyInstance) => {
  app.register(jwt, {
    secret: env.JWT_SECRET,
    sign: {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  });

  app.decorate("requireAuth", async (req) => {
    await req.jwtVerify<JwtPayload>();
  });
});

declare module "fastify" {
  interface FastifyInstance {
    requireAuth: (req: import("fastify").FastifyRequest) => Promise<void>;
  }
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: JwtPayload;
    user: JwtPayload;
  }
}

