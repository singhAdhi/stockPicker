import screenerController from "./screener.controller.js";
import express from "express";
import authenticate from "../../middleware/authenticate.js";
import { screenerLimiter } from "../../middleware/rateLimiter.js";

const router = express.Router();

router.post("/run", authenticate, screenerLimiter,screenerController.runScreener);
router.get("/", authenticate, screenerController.getLatestScores);

export default router;
