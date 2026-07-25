import "dotenv/config";
import express from "express";
import prisma from "./db/prisma.js";
import authRoutes from "./modules/auth/auth.routes.js";
import stocksRoutes from "./modules/stocks/stocks.routes.js";
import screenerRoutes from "./modules/screener/screener.routes.js";
import requestLogger from "./middleware/requestLogger.js";
import logger from "./utils/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import { generalLimiter } from "./middleware/rateLimiter.js";
import { helmetConfig, corsConfig } from './config/security.js'
import scheduleScreener from "./jobs/screener.job.js";
import { connectRedis,disconnectRedis } from "./redis/client.js";

const app = express();
const PORT = process.env.PORT || 3000;
await connectRedis().catch((error)=>{
    logger.error("Redis connection failed")
})
app.use(helmetConfig)
app.use(corsConfig)
app.use(requestLogger);
app.use(express.json());
app.use(generalLimiter);

app.use("/auth", authRoutes);
app.use("/stocks", stocksRoutes);
app.use("/screener", screenerRoutes);

app.get("/", async (req, res, next) => {
  try {
    // Try to count users in database
    const userCount = await prisma.user.count();
    res.send(`Hello. Users in database: ${userCount}`);
  } catch (error) {
    next(error);
  }
});

// Error handler must be registered last
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  scheduleScreener();
});


process.on("SIGINT",async ()=>{
    await disconnectRedis()
    process.exit(0)
})
