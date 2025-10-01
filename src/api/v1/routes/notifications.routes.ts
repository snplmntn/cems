import type { Router } from "express";
import express from "express";
import { authenticate } from "../../../middlewares/auth.middleware";
import * as ctrl from "../controllers/notifications.controller";

const router = express.Router();

router.use(authenticate);
router.get("/", ctrl.listMine);
router.patch("/:id/read", ctrl.markRead);

export default router;
