import { successResponse } from "@lib/response";
import { Router, type Response, type Request } from "express";
import express from "express";

export const health_router: Router = express.Router();

health_router.get("/", (_req: Request, res: Response) => {
  return successResponse({
    res,
    message: "service is healthy",
  });
});
