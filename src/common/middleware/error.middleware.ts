import type { ErrorRequestHandler } from "express";
import { AppError } from "../../lib/app.error";
import { logger } from "@util/logger";
import { errorResponse } from "@lib/response";
import { StatusCodes } from "http-status-codes";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    if (err.isOperational == false) {
      logger.fatal(
        `Non operational error occured.\nerror message: ${err.message}\nerror cause: ${err.cause}`,
      );
    }
    return errorResponse({
      res,
      message: err.message,
      statusCode: err.statusCode,
      error: err,
    });
  }

  logger.error(err);
  return errorResponse({
    res,
    message: "Internal server error",
    statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
  });
};
