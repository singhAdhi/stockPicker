// src/modules/stocks/stocks.routes.js

import express from "express";
import stocksController from "./stocks.controller.js";
import authenticate from "../../middleware/authenticate.js";

const router = express.Router();

// All stock routes require login
router.get("/", authenticate, stocksController.searchStocks);
router.get("/:symbol", authenticate, stocksController.getStockDetail);

export default router;
