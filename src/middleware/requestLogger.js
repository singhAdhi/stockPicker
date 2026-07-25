// src/middleware/requestLogger.js

import logger from '../utils/logger.js'

const requestLogger = (req, res, next) => {
  // When did request start
  const start = Date.now()

  // When response finishes, log the details
  res.on('finish', () => {
    const duration = Date.now() - start

    logger.info('Request completed', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      // Never log passwords or tokens
      // Just log that a body existed
      hasBody: !!req.body
    })
  })

  next()
}

export default requestLogger