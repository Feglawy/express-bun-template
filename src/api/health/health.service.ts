import { AppError } from "@lib/app.error";
import { sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { StatusCodes } from "http-status-codes";

export function create_health_service(db?: NodePgDatabase) {
  return {
    async check_db() {
      if (!db) {
        throw new AppError(
          "Database is not configured",
          StatusCodes.SERVICE_UNAVAILABLE,
        );
      }
      try {
        await db.execute(sql`SELECT 1`);
      } catch (error) {
        throw new AppError(
          "Database disconected",
          StatusCodes.SERVICE_UNAVAILABLE,
          false,
        );
      }
    },
  };
}

export type HealthServiceType = ReturnType<typeof create_health_service>;
