// src/modules/screener/screener.service.js

import { fetchNifty50List } from "../../utils/fetchNifty50.js"
import { scoreStock } from "../../engine/scorer.js"
import prisma from "../../db/prisma.js"
import cache from "../../utils/cache.js"
import logger from "../../utils/logger.js"

const CACHE_KEY = 'screener:latest'
const CACHE_TTL = 60 * 60 * 24  // 24 hours in seconds

const screenerService = {

  async runScreener() {
    const stocks = await fetchNifty50List()
    const results = []

    for (const stock of stocks) {
      const scored = await scoreStock(stock.symbol, stock.name)

      if (!scored) continue
      results.push(scored)
    }

    // Sort by overall score
     await prisma.$transaction(async(tx)=>{

      await tx.stockScore.deleteMany({
        where:{
          createdAt:{
            gte: new Date(new Date().setHours(0,0,0,0))
          }
        }
      })

      await tx.stockScore.createMany({
        data: results.map(r => ({ ...r }))
      })
     })
    await cache.set(CACHE_KEY, results, CACHE_TTL)
logger.info("Cache updated with fresh results")

     return results;
  },

  async getLatestScores(limit = 10) {
    // Step 1: Check cache first
    const cached = await cache.get(CACHE_KEY)

    if (cached) {
      logger.info('Returning screener results from cache')
      return cached.slice(0, limit)
    }

    // Step 2: Cache miss. Go to database.
    logger.info('Cache miss. Fetching from database.')

    const stocks = await prisma.stockScore.findMany({
      orderBy: { overallScore: 'desc' },
      take: limit
    })

    // Step 3: Store in cache for next time
    if (stocks.length > 0) {
      await cache.set(CACHE_KEY, stocks, CACHE_TTL)
    }

    return stocks
  }
}

export default screenerService