import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import AppError from "../utils/appError";

export type Role = "admin" | "organizer" | "user";

export interface JWTPayload {
  id: string;
  role: Role;
  email: string;
  iat?: number;
  exp?: number;
}

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token =
    (req.cookies?.token as string) ||
    (req.headers.authorization?.split(" ")[1] as string);
  if (!token)
    return next(new AppError("Access denied. No token provided.", 401));
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_KEY as string
    ) as JWTPayload;
    (req as any).user = decoded;
    next();
  } catch (e) {
    return next(new AppError("Access denied. Invalid token.", 403));
  }
};

export const authorize = (...allowed: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as JWTPayload | undefined;
    if (!user) return next(new AppError("Unauthorized", 401));
    if (!allowed.includes(user.role))
      return next(new AppError("Forbidden", 403));
    next();
  };
};
