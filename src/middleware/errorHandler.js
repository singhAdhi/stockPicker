import logger from "../utils/logger.js";

const errorHandler = (err, req, res, next) => {
  logger.error("Request failed",{
     message: err.message,
    url: req.url,
    method: req.method,
    stack: err.stack
  })
   const statusCode = err.statusCode || 500
  const message = err.message || 'Something went wrong'
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500
      ? 'Something went wrong'
      : message
  })
};

  export default errorHandler;
