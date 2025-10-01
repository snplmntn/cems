import type { Router } from "express";
import express from "express";
import { authenticate } from "../../../middlewares/auth.middleware";
import * as ctrl from "../controllers/registrations.controller";

const router = express.Router();

router.use(authenticate);
router.get("/event/:eventId", ctrl.listForEvent);
router.post("/event/:eventId", ctrl.create);
router.patch("/:id", ctrl.update);

export default router;
