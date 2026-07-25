import cron from "node-cron";
import screenerService from "../modules/screener/screener.service.js";
import logger from "../utils/logger.js";

export default function scheduleScreener() {
  // Schedule to run every day at midnight
  cron.schedule("0 0 * * *", async () => {
    logger.info("Starting scheduled stock screener job...");
    try {
      await screenerService.runScreener();
      logger.info("Scheduled stock screener job completed successfully.");
    } catch (error) {
      logger.error("Error in scheduled stock screener job:", error);
    }
  });

  logger.info("Stock screener job scheduled successfully (daily at midnight).");
}
