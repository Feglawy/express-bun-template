import type { Response } from "express";
import type { ApiResponse } from "../types/api-response";

type ResponseParams<T> = {
  res: Response;
  data?: T;
  message?: string;
  statusCode?: number;
  error?: Error;
};

export function successResponse<T>({
  res,
  data,
  message,
  statusCode = 200,
}: ResponseParams<T>) {
  const response: ApiResponse<T> = {
    success: true,
    message,
    status_code: statusCode,
    data,
  };

  return res.status(statusCode).json(response);
}

export function errorResponse<T>({
  res,
  message,
  statusCode = 500,
  error,
}: ResponseParams<T>) {
  const response: ApiResponse = {
    success: false,
    message,
    status_code: statusCode,
    error: error,
  };

  return res.status(statusCode).json(response);
}
