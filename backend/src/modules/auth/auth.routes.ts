import { Router } from "express";
import * as authController from "./auth.controller.js";
// import { registerSchema } from "./auth.schema.js";

const router = Router();
router.post("/register", authController.register);

export default router;