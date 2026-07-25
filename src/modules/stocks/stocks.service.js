// src/modules/stocks/stocks.service.js

import YahooFinance from "yahoo-finance2";
import AppError from "../../utils/AppError.js";

// create a single reusable YahooFinance client instance
const yahooFinance = new YahooFinance();

const stocksService = {
  async searchStocks(query) {
    if (!query || query.length < 2) {
      throw new AppError("Search query too short", 400);
    }

    const results = await yahooFinance.search(query);

    const stocks = results.quotes
      .filter((q) => q.quoteType === "EQUITY")
      .map((q) => ({
        symbol: q.symbol,
        name: q.shortname || q.longname,
        exchange: q.exchange,
        type: q.quoteType,
      }));

    return stocks;
  },

  async getStockDetail(symbol) {
    const data = await yahooFinance.quoteSummary(symbol, {
      modules: ["price", "summaryDetail", "defaultKeyStatistics"],
    });

    const price = data.price;
    const summary = data.summaryDetail;
    const stats = data.defaultKeyStatistics;

    return {
      symbol: price.symbol,
      name: price.longName || price.shortName,
      exchange: price.exchangeName,
      currency: price.currency,
      currentPrice: price.regularMarketPrice,
      previousClose: price.regularMarketPreviousClose,
      change: price.regularMarketChange,
      changePercent: price.regularMarketChangePercent,
      dayHigh: price.regularMarketDayHigh,
      dayLow: price.regularMarketDayLow,
      volume: price.regularMarketVolume,
      marketCap: price.marketCap,
      fiftyTwoWeekHigh: summary?.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: summary?.fiftyTwoWeekLow,
      peRatio: summary?.trailingPE,
      eps: stats?.trailingEps,
    };
  },
};

export default stocksService;
