import AppError from "../../utils/AppError.js";
import screenerService from "./screener.service.js";

const screenerController = {
  async runScreener(req, res, next) {
    try {
      const results = await screenerService.runScreener();

      res.status(201).json({
        success: true,
        message: "Screener run completed successfully",
        data: { results },
      });
    } catch (error) {
      next(error);
    }
  },

  async getLatestScores(req, res, next) {
    try {
      const limit = Number(req.query.limit ?? 10);
      if (!Number.isInteger(limit) || limit <= 0) {
        throw new AppError("Query parameter 'limit' must be a positive integer", 400);
      }

      const scores = await screenerService.getLatestScores(limit);
      res.status(200).json({
        success: true,
        data: { scores },
      });
    } catch (error) {
      next(error);
    }
  },
};

export default screenerController;
