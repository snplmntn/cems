import { Router } from "express";
import authRouter from "./auth.routes";
import usersRouter from "./users.routes";
import eventsRouter from "./events.routes";
import registrationsRouter from "./registrations.routes";
import notificationsRouter from "./notifications.routes";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", usersRouter);
router.use("/events", eventsRouter);
router.use("/registrations", registrationsRouter);
router.use("/notifications", notificationsRouter);

export default router;
