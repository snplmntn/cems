import type { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import * as svc from "../../../services/users.service";

export const list = catchAsync(async (req: Request, res: Response) => {
  const page = parseInt((req.query.page as string) || "1", 10);
  const limit = parseInt((req.query.limit as string) || "20", 10);
  const result = await svc.listUsers(page, limit);
  res.status(200).json({
    status: "success",
    data: result.data,
    pagination: { total: result.total, page, limit },
  });
});

export const get = catchAsync(async (req: Request, res: Response) => {
  const user = await svc.getUser(req.params.id);
  res.status(200).json({ status: "success", data: user });
});

export const update = catchAsync(async (req: Request, res: Response) => {
  const user = await svc.updateUser(req.params.id, req.body);
  res.status(200).json({ status: "success", data: user });
});

export const remove = catchAsync(async (req: Request, res: Response) => {
  await svc.deleteUser(req.params.id);
  res.status(204).send();
});
