import { defineConfig } from "drizzle-kit";
import "dotenv/config";
import { config } from "@util/env";

if (!config.db.url) {
  throw new Error("DB_URL is required for Drizzle commands");
}

export default defineConfig({
  schema: "./src/db/schema/**/*.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: config.db.url,
  },
});
