// src/modules/stocks/stocks.controller.js

import stocksService from "./stocks.service.js";

const stocksController = {
  async searchStocks(req, res, next) {
    try {
      const { search } = req.query;
      const stocks = await stocksService.searchStocks(search);

      res.status(200).json({
        success: true,
        data: { stocks },
      });
    } catch (error) {
      next(error);
    }
  },

  async getStockDetail(req, res, next) {
    try {
      const { symbol } = req.params;
      const stock = await stocksService.getStockDetail(symbol.toUpperCase());

      res.status(200).json({
        success: true,
        data: { stock },
      });
    } catch (error) {
      next(error);
    }
  },
};

export default stocksController;
