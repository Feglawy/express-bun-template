import { successResponse } from "@lib/response";
import { type Request, type Response } from "express";
import type { HealthServiceType } from "./health.service";

export function create_health_controller(service: HealthServiceType) {
  return {
    check_server(_req: Request, res: Response) {
      return successResponse({
        res,
        message: "Service is healthy",
      });
    },
    async check_db(_req: Request, res: Response) {
      await service.check_db();
      return successResponse({
        res,
        message: "Service is healthy",
      });
    },
  };
}

export type HealthControllerType = ReturnType<typeof create_health_controller>;
