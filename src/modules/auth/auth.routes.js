import express from "express";
import authController from "./auth.controller.js";
import authenticate from "../../middleware/authenticate.js";
import validate from "../../middleware/validate.js";
import { registerSchema, loginSchema } from "./auth.validation.js";
import { authLimiter } from "../../middleware/rateLimiter.js";

const authRouter = express.Router();
authRouter.post("/register",authLimiter, validate(registerSchema), authController.register);
authRouter.post("/login",authLimiter,validate(loginSchema), authController.login);

// Protected routes
authRouter.get("/me", authenticate, authController.getMe);

export default authRouter;
