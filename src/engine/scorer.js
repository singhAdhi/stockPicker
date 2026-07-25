import YahooFinance from "yahoo-finance2";
import logger from "../utils/logger.js";

const yahooFinance = new YahooFinance({
  suppressNotices: ["ripHistorical", "yahooSurvey"],
});

async function getPriceHistory(symbol) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 60);

  const result = await yahooFinance.chart(symbol, {
    period1: startDate,
    period2: endDate,
    interval: "1d",
  });

  const closePrices = result?.quotes?.map((quote) => quote.close) || result?.result?.[0]?.indicators?.quote?.[0]?.close || [];

  return Array.isArray(closePrices) ? closePrices.filter((price) => price != null) : [];
}

function calculateTechnicalScore(prices) {
  let stockScore = 50;
  const twentyDaysAverage = prices.slice(-20).reduce((acc, item) => acc + item, 0) / 20;
  const fiftyDaysAverage = prices.slice(-50).reduce((acc, item) => acc + item, 0) / 50;
  const lastItem = prices[prices.length - 1];

  if (lastItem > twentyDaysAverage) {
    stockScore += 20;
  } else {
    stockScore -= 20;
  }

  if (lastItem > fiftyDaysAverage) {
    stockScore += 20;
  } else {
    stockScore -= 20;
  }

  if (twentyDaysAverage > fiftyDaysAverage) {
    stockScore += 10;
  } else {
    stockScore -= 10;
  }

  return Math.min(100, Math.max(0, stockScore));
}

async function calculateFundamentalScore(symbol) {
  let stockScore = 50;

  try {
    const data = await yahooFinance.quoteSummary(symbol, {
      modules: ["defaultKeyStatistics", "financialData"],
    });

    const pe = data.defaultKeyStatistics?.forwardPE;
    const roe = data.financialData?.returnOnEquity;
    const margin = data.financialData?.profitMargins;

    if (pe) {
      if (pe < 15) stockScore += 20;
      else if (pe < 25) stockScore += 10;
      else if (pe < 40) stockScore -= 5;
      else stockScore -= 20;
    }

    if (roe) {
      if (roe > 0.2) stockScore += 20;
      else if (roe > 0.12) stockScore += 10;
      else if (roe < 0.05) stockScore -= 15;
    }

    if (margin) {
      if (margin > 0.2) stockScore += 10;
      else if (margin > 0.1) stockScore += 5;
      else if (margin < 0) stockScore -= 20;
    }
  } catch (error) {
    return 50;
  }

  return Math.min(100, Math.max(0, stockScore));
}

export async function scoreStock(symbol, name) {
  try {
    const prices = await getPriceHistory(symbol);

    if (!prices || prices.length < 20) {
     logger.info("Not enough price data to score stock",{
      symbol:symbol
     })
      return null;
    }

    const technicalScore = calculateTechnicalScore(prices);
    const fundamentalScore = await calculateFundamentalScore(symbol);
    const overallScore = Math.round(technicalScore * 0.5 + fundamentalScore * 0.5);
    const price = prices[prices.length - 1];

    return {
      symbol,
      name,
      technicalScore: Math.round(technicalScore),
      fundamentalScore: Math.round(fundamentalScore),
      overallScore,
      price,
    };
  } catch (error) {
    logger.error("Failed to score stock",{
      message:error.message,
      symbol:symbol,
    })
    return null;
  }
}
