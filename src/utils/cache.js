// src/utils/cache.js

import redis from '../db/redis.js'
import logger from './logger.js'

const cache = {
  // Store data with expiry
  async set(key, data, ttlSeconds = 3600) {
    try {
      await redis.set(key, JSON.stringify(data), 'EX', ttlSeconds)
    } catch (error) {
      logger.error('Cache set failed', { key, message: error.message })
    }
  },

  // Get data from cache
  async get(key) {
    try {
      const data = await redis.get(key)
      return data ? JSON.parse(data) : null
    } catch (error) {
      logger.error('Cache get failed', { key, message: error.message })
      return null
    }
  },

  // Delete cached data
  async del(key) {
    try {
      await redis.del(key)
    } catch (error) {
      logger.error('Cache delete failed', { key, message: error.message })
    }
  }
}

export default cache