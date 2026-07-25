// src/config/security.js

import helmet from 'helmet'
import cors from 'cors'

// Helmet configuration
export const helmetConfig = helmet({
  // Prevents clickjacking
  // No one can put your site in an iframe
  frameguard: { action: 'deny' },

  // Hides that you are using Express
  // Attacker cannot target Express vulnerabilities
  hidePoweredBy: true,

  // Forces HTTPS in production
  // Browser remembers to always use HTTPS
  hsts: {
    maxAge: 31536000,  // 1 year
    includeSubDomains: true
  },

  // Prevents MIME type sniffing
  noSniff: true,

  // Basic XSS protection
  xssFilter: true
})

// CORS configuration
const allowedOrigins = [
  'http://localhost:3000',   // Next.js dev server
  'http://localhost:5173',   // Vite dev server
  process.env.FRONTEND_URL  // Production frontend URL
].filter(Boolean)  // remove undefined values

export const corsConfig = cors({
  origin: (origin, callback) => {
    // Allow requests with no origin
    // (mobile apps, Postman, server to server)
    if (!origin) return callback(null, true)

    if (allowedOrigins.includes(origin)) {
      callback(null, true)   // allowed
    } else {
      callback(new Error(`CORS: Origin ${origin} not allowed`))
    }
  },

  // Allow cookies to be sent cross-origin
  // Needed for refresh token cookie
  credentials: true,

  // Allowed HTTP methods
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],

  // Allowed headers
  allowedHeaders: ['Content-Type', 'Authorization']
})