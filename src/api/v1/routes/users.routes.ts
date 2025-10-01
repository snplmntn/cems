import type { Router } from "express";
import express from "express";
import * as ctrl from "../controllers/users.controller";
import { authenticate, authorize } from "../../../middlewares/auth.middleware";

const router = express.Router();

router.use(authenticate);
router.get("/", authorize("admin"), ctrl.list);
router.get("/:id", ctrl.get);
router.patch("/:id", ctrl.update);
router.delete("/:id", authorize("admin"), ctrl.remove);

export default router;
