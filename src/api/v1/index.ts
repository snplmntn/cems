import { Router } from "express";
import cemsRoutes from "./routes/cems";

const router = Router();

router.use("/", cemsRoutes);

export default router;
