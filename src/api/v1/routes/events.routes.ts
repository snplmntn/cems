import type { Router } from "express";
import express from "express";
import { z } from "zod";
import * as ctrl from "../controllers/events.controller";
import { authenticate, authorize } from "../../../middlewares/auth.middleware";
import { validate } from "../../../middlewares/validate.middleware";

const router = express.Router();

router.get("/", ctrl.list);
router.get("/popular", ctrl.popular);
router.get("/:id", ctrl.get);

router.use(authenticate);

const upsertSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    location: z.string().optional(),
    date: z.string().min(1),
  }),
});

router.post(
  "/",
  authorize("admin", "organizer"),
  validate(upsertSchema),
  ctrl.create
);
router.patch(
  "/:id",
  authorize("admin", "organizer"),
  validate(upsertSchema.partial()),
  ctrl.update
);
router.delete("/:id", authorize("admin"), ctrl.remove);

export default router;
