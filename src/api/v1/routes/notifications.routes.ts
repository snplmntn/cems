import { Router } from "express";
import { authenticate } from "../../../middlewares/auth.middleware";
import * as ctrl from "../controllers/notifications.controller";

const router = Router();

router.use(authenticate);
router.get("/", ctrl.listMine);
router.patch("/:id/read", ctrl.markRead);

export default router;
