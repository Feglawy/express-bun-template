import type { Response } from "express";

interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  status_code: number;
  data?: T | null;
  error?: Error | null;
}

type ResponseParams<T> = {
  res: Response;
  data?: T;
  message?: string;
  statusCode?: number;
  details?: unknown;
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

export function errorResponse({
  res,
  message,
  statusCode = 500,
  details,
}: ResponseParams<never>) {
  const response: ApiResponse = {
    success: false,
    message,
    status_code: statusCode,
    ...(details !== undefined && { details }),
  };

  return res.status(statusCode).json(response);
}
