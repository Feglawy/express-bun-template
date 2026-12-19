import { Router, type Response, type Request } from "express";
import express from "express";
import {
  create_health_controller,
  type HealthControllerType,
} from "./health.controller";
import {
  create_health_service,
  type HealthServiceType,
} from "./health.service";
import { getDatabase } from "@db/index";

const service: HealthServiceType = create_health_service(getDatabase());
const controller: HealthControllerType = create_health_controller(service);

export const health_router: Router = express.Router();

health_router.get("/", controller.check_server);

health_router.get("/db", controller.check_db);
