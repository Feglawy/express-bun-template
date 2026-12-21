import { Router } from "express";
import express from "express";
import {
  create_health_controller,
  type HealthControllerType,
} from "./health.controller";
import {
  create_health_service,
  type HealthServiceType,
} from "./health.service";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export function get_health_router(db?: NodePgDatabase) {
  const health_router: Router = express.Router();

  const service: HealthServiceType = create_health_service(db);
  const controller: HealthControllerType = create_health_controller(service);

  health_router.get("/", controller.check_server);

  health_router.get("/db", controller.check_db);

  return health_router;
}
