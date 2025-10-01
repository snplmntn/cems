import type { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import * as svc from "../../../services/events.service";
import { getIO } from "../../../services/socket";

export const list = catchAsync(async (req: Request, res: Response) => {
  const page = parseInt((req.query.page as string) || "1", 10);
  const limit = parseInt((req.query.limit as string) || "20", 10);
  const result = await svc.listEvents(page, limit);
  res.status(200).json({
    status: "success",
    data: result.data,
    pagination: { total: result.total, page, limit },
  });
});

export const popular = catchAsync(async (_req: Request, res: Response) => {
  const data = await svc.getPopularEvents();
  res.status(200).json({ status: "success", data });
});

export const get = catchAsync(async (req: Request, res: Response) => {
  const event = await svc.getEvent(req.params.id);
  res.status(200).json({ status: "success", data: event });
});

export const create = catchAsync(async (req: Request, res: Response) => {
  const creatorId = (req as any).user.id as string;
  const created = await svc.createEvent({ ...req.body, created_by: creatorId });
  getIO()?.emit("event:created", created);
  res.status(201).json({ status: "success", data: created });
});

export const update = catchAsync(async (req: Request, res: Response) => {
  const updated = await svc.updateEvent(req.params.id, req.body);
  getIO()?.emit("event:updated", updated);
  res.status(200).json({ status: "success", data: updated });
});

export const remove = catchAsync(async (req: Request, res: Response) => {
  await svc.deleteEvent(req.params.id);
  res.status(204).send();
});
