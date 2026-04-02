import { z } from "zod";

export const RegisterBodySchema = z.object({
  name: z.string().min(1).max(120).optional(),
  email: z.string().email().max(320),
  password: z.string().min(8).max(200),
  orgName: z.string().min(1).max(120).optional(),
});

export type RegisterBody = z.infer<typeof RegisterBodySchema>;

export const LoginBodySchema = z.object({
  email: z.string().email().max(320),
  password: z.string().min(1).max(200),
});

export type LoginBody = z.infer<typeof LoginBodySchema>;

