import { NotFoundError } from "@lib/app.error";
import type { NextFunction, Request, RequestHandler, Response } from "express";

export const not_found: RequestHandler = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  next(new NotFoundError(`Route ${req.originalUrl} not found`));
};
