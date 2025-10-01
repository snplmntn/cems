import type { Request, Response, NextFunction } from "express";

const sanitize = (input: any): any => {
  if (Array.isArray(input)) return input.map(sanitize);
  if (input !== null && typeof input === "object") {
    const sanitized: Record<string, any> = {};
    for (const key in input) {
      if (!key.startsWith("$") && !key.includes(".")) {
        sanitized[key] = sanitize(input[key]);
      }
    }
    return sanitized;
  }
  return input;
};

const sanitizeInPlace = (target: any) => {
  const sanitized = sanitize(target);
  Object.keys(target).forEach((k) => delete target[k]);
  Object.assign(target, sanitized);
};

const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
  if (req.body) sanitizeInPlace(req.body);
  if (req.query) sanitizeInPlace(req.query);
  if (req.params) sanitizeInPlace(req.params);
  next();
};

export default sanitizeInput;
