import { drizzle } from "drizzle-orm/node-postgres";
import { config } from "@util/env";
import { Pool } from "pg";
import { AppError } from "@lib/app.error";

let pool: InstanceType<typeof Pool> | null = null;
let db: ReturnType<typeof drizzle> | null = null;

export const getDatabase = () => {
  if (!config.db.url) {
    throw new AppError("Database is not configured", 500, false);
  }

  if (!pool) {
    pool = new Pool({
      connectionString: config.db.url,
    });

    db = drizzle({ client: pool });
  }

  return db!;
};

export const closeDatabase = async () => {
  if (!pool) return;

  await pool.end();

  pool = null;
  db = null;
};
