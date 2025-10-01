import type { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import * as svc from "../../../services/registrations.service";
import * as eventSvc from "../../../services/events.service";
import * as notifSvc from "../../../services/notifications.service";
import { getIO } from "../../../services/socket";

export const listForEvent = catchAsync(async (req: Request, res: Response) => {
  const data = await svc.listRegistrationsForEvent(req.params.eventId);
  res.status(200).json({ status: "success", data });
});

export const create = catchAsync(async (req: Request, res: Response) => {
  try {
    const created = await svc.createRegistration({
      ...req.body,
      user_id: (req as any).user.id,
      event_id: req.params.eventId,
    });
    // Fetch event to get organizer
    const event = await eventSvc.getEvent(req.params.eventId);
    if (event && event.created_by) {
      await notifSvc.createNotification({
        user_id: event.created_by,
        event_id: req.params.eventId,
        message: `A new user has registered for your event: ${event.title}`,
      });
    }
    getIO()
      ?.to(`event:${req.params.eventId}`)
      .emit("registration:created", created);
    res.status(201).json({ status: "success", data: created });
  } catch (err: any) {
    // Handle unique constraint violation (duplicate registration)
    if (
      err.code === "23505" ||
      (err.message && err.message.includes("duplicate key value"))
    ) {
      return res.status(409).json({
        status: "error",
        message: "User is already registered for this event.",
        error: {
          code: err.code,
          details: err.detail || err.message,
        },
      });
    }
    // Fallback: rethrow for global error handler
    throw err;
  }
});

export const update = catchAsync(async (req: Request, res: Response) => {
  const updated = await svc.updateRegistration(req.params.id, req.body);
  // Notify user if status changed
  if (req.body.status && updated) {
    await notifSvc.createNotification({
      user_id: updated.user_id,
      event_id: updated.event_id,
      message: `Your registration status for event has been updated to: ${req.body.status}`,
    });
  }
  res.status(200).json({ status: "success", data: updated });
});
