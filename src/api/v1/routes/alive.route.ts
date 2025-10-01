import { Router } from "express";
import { alive } from "../controllers/alive.controller";

const router = Router();

// Health check endpoint
router.get("/", alive);

export default router;
