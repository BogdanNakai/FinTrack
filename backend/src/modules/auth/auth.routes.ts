import { Router } from "express";
import * as authController from "./auth.controller.js";
import {AuthValidate} from "../../shared/middleware/auth.middleware.js";
import { registerSchema } from "./auth.schema.js";

const router = Router();
router.post("/register", AuthValidate(registerSchema), authController.register);

export default router;