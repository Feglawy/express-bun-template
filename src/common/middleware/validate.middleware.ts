import { BadRequestError } from "@lib/app.error";
import type { RequestHandler } from "express";
import type { z } from "zod";

type ValidationTarget = "body" | "query" | "params";

export const validate =
  (schema: z.ZodType, target: ValidationTarget = "body"): RequestHandler =>
  async (req, _res, next) => {
    try {
      const result = await schema.safeParseAsync(req[target]);

      if (!result.success) {
        return next(
          new BadRequestError("Validation failed", result.error.issues),
        );
      }

      Object.defineProperty(req, target, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: result.data,
      });

      next();
    } catch (err) {
      next(err);
    }
  };
