import { z } from "zod";
import type { AppEnv } from "../types/env.types";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().min(1).max(65535).default(8080),
  ALLOWED_ORIGINS: z
    .string()
    .min(1)
    .transform((val) => val.split(",").map((o) => o.trim())),
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.string().email(),
  FIREBASE_PRIVATE_KEY: z.string().min(1),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(30),
});

function loadEnv(): AppEnv {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const formatted = parsed.error.format();
    console.error("Invalid environment variables:", JSON.stringify(formatted, null, 2));
    process.exit(1);
  }

  return parsed.data;
}

export const env: AppEnv = loadEnv();
