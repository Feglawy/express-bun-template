import "dotenv/config";
import { z } from "zod";

const env_schema = z.object({
  // Server
  ENV: z.enum(["development", "testing", "production"]).default("development"),

  HOST: z.string().default("0.0.0.0"),

  PORT: z.coerce.number().int().positive().default(3000),

  CORS_ORIGIN: z
    .string()
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.union([z.literal("*"), z.string().url()])).min(1)),

  // Database
  DB_URL: z.string().url().optional(),

  DB_HOST: z.string().default("localhost"),

  DB_PORT: z.coerce.number().int().positive().default(5432),

  DB_USER: z.string().default("postgres"),

  DB_PASSWORD: z.string().default(""),

  DB_NAME: z.string().default(""),

  // Cache (Redis)
  CACHE_URL: z.string().url().default("redis://localhost:6379"),
});

const parsed = env_schema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:");
  console.error(z.treeifyError(parsed.error));
  process.exit(1);
}

export const config = {
  server: {
    env: parsed.data.ENV,
    host: parsed.data.HOST,
    port: parsed.data.PORT,
    cors: parsed.data.CORS_ORIGIN,
  },

  db: {
    url: parsed.data.DB_URL,
    host: parsed.data.DB_HOST,
    port: parsed.data.DB_PORT,
    user: parsed.data.DB_USER,
    password: parsed.data.DB_PASSWORD,
    name: parsed.data.DB_NAME,
  },

  cache: {
    url: parsed.data.CACHE_URL,
  },
} as const;

export type Config = typeof config;
