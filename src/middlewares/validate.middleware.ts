import type { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import AppError from "../utils/appError";

export const validate = (schema: ZodSchema<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Try to validate req.body directly if schema expects it, else pass {body,query,params}
    let result = schema.safeParse(req.body);
    if (!result.success) {
      // fallback: try the old way for schemas expecting {body,query,params}
      result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
    }
    if (!result.success) {
      return next(
        new AppError(result.error.errors.map((e) => e.message).join(", "), 400)
      );
    }
    next();
  };
};
