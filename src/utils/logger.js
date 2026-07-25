// src/utils/logger.js

import winston from 'winston'

const logger = winston.createLogger({
  // Minimum level to log
  // In production: only info and above
  // In development: everything including debug
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',

  // Format of each log entry
  format: winston.format.combine(
    // Add timestamp to every log
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    // Format as JSON
    winston.format.json()
  ),

  // WHERE to send logs
  transports: [
    // Always log to console
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),  // colors in terminal
        winston.format.simple()     // readable in development
      )
    }),

    // Save error logs to file
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error'  // only errors go here
    }),

    // Save all logs to file
    new winston.transports.File({
      filename: 'logs/combined.log'
    })
  ]
})

export default logger