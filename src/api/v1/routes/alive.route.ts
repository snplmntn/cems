import type { Router } from "express";
import express from "express";
import { alive } from "../controllers/alive.controller";

const router = express.Router();

// Health check endpoint
router.get("/", alive);

export default router;
