import type { Router } from "express";
import express from "express";
import authRouter from "./auth.routes";
import usersRouter from "./users.routes";
import eventsRouter from "./events.routes";
import registrationsRouter from "./registrations.routes";
import notificationsRouter from "./notifications.routes";
import aliveRouter from "./alive.route";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/users", usersRouter);
router.use("/events", eventsRouter);
router.use("/registrations", registrationsRouter);
router.use("/notifications", notificationsRouter);
router.use("/alive", aliveRouter);

export default router;
