import type { Router } from "express";
import express from "express";
import { z } from "zod";
import { validate } from "../../../middlewares/validate.middleware";
import * as ctrl from "../controllers/auth.controller";

const router = express.Router();

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
  }),
});
const loginSchema = z.object({
  body: z.object({ email: z.string().email(), password: z.string().min(6) }),
});

router.post("/register", validate(registerSchema), ctrl.register);
router.post("/login", validate(loginSchema), ctrl.login);
router.post("/logout", ctrl.logout);

export default router;
