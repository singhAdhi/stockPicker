// src/middleware/rateLimiter.js

import rateLimit from 'express-rate-limit'

// General API limit
// Applied to all routes
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max: 100,                    // 100 requests per 15 min
  message: {
    success: false,
    message: 'Too many requests. Please try again after 15 minutes.'
  },
  standardHeaders: true,   // sends rate limit info in headers
  legacyHeaders: false
})

// Strict limit for auth routes
// Prevents brute force attacks
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 minutes
  max: 5,                      // only 5 attempts per 15 min
  message: {
    success: false,
    message: 'Too many login attempts. Please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

// Strict limit for screener run
// Prevents expensive operation abuse
export const screenerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,   // 1 hour
  max: 3,                      // only 3 runs per hour
  message: {
    success: false,
    message: 'Screener run limit reached. Please try again after 1 hour.'
  },
  standardHeaders: true,
  legacyHeaders: false
})