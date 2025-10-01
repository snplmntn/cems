import type { Router } from "express";
import express from "express";
import cemsRoutes from "./routes/cems";

const router = express.Router();

router.use("/", cemsRoutes);

export default router;
