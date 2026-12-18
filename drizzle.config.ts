import { defineConfig } from "drizzle-kit";
import "dotenv/config";
import { config } from "@util/env";

export default defineConfig({
  schema: "./src/db/schema/**/*.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: config.db.url!,
  },
});
