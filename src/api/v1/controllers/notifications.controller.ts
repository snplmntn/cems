import type { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import * as svc from "../../../services/notifications.service";

export const listMine = catchAsync(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const data = await svc.listNotificationsForUser(userId);
  res.status(200).json({ status: "success", data });
});

export const markRead = catchAsync(async (req: Request, res: Response) => {
  const updated = await svc.markNotificationRead(req.params.id);
  res.status(200).json({ status: "success", data: updated });
});
