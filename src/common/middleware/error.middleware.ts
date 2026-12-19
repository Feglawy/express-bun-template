import type { ErrorRequestHandler } from "express";
import { AppError, BadRequestError } from "../../lib/app.error";
import { logger } from "@util/logger";
import { errorResponse } from "@lib/response";
import { StatusCodes } from "http-status-codes";

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err.isOperational === false) {
    logger.fatal(
      `Non operational error occured.\nerror message: ${err.message}\nerror cause: ${err.cause}`,
    );
  }

  const statusCode =
    err instanceof AppError
      ? err.statusCode
      : StatusCodes.INTERNAL_SERVER_ERROR;

  const message =
    err instanceof AppError ? err.message : "Internal Server Error";

  logger.error(
    { err, method: req.method, url: req.originalUrl },
    "Request failed",
  );

  const details = err instanceof BadRequestError ? err.details : undefined;

  return errorResponse({
    res,
    message: message,
    statusCode: statusCode,
    ...(details !== undefined && { details }),
  });
};
