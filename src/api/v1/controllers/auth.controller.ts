import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import AppError from "../../../utils/appError";
import catchAsync from "../../../utils/catchAsync";
import { createUser, findUserByEmail } from "../../../services/users.service";
import { Role, User } from "../../../models/cems";

const signToken = (payload: { id: string; role: Role; email: string }) => {
  return jwt.sign(payload, process.env.JWT_KEY as string, { expiresIn: "30d" });
};

export const register = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body as {
      name: string;
      email: string;
      password: string;
    };
    const existing = await findUserByEmail(email);
    if (existing) return next(new AppError("Email already registered", 400));
    const user = (await createUser({
      name,
      email,
      password,
      role: "user" as Role,
    })) as User;
    const token = signToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    res.status(201).json({
      status: "success",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  }
);

export const login = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body as { email: string; password: string };
    const user = await findUserByEmail(email);
    if (!user) return next(new AppError("Invalid credentials", 401));
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return next(new AppError("Invalid credentials", 401));
    const token = signToken({
      id: user.id,
      role: user.role,
      email: user.email,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    res.status(200).json({
      status: "success",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  }
);

export const logout = catchAsync(async (req: Request, res: Response) => {
  res.clearCookie("token");
  res.status(200).json({ status: "success", message: "Logged out" });
});
