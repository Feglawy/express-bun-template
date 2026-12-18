import { drizzle } from "drizzle-orm/node-postgres";
import { config } from "@util/env";
import { Pool } from "pg";

if (!config.db.url) {
  throw new Error("DB_URL is required to connect to the database");
}

const pool = new Pool({
  connectionString: config.db.url,
  max: 20,
  idleTimeoutMillis: 30000, // Connection timeout
  connectionTimeoutMillis: 2000,
});

export const db = drizzle({ client: pool });
