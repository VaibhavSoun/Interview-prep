const logger = require('../utils/logger');

// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  logger.error({
    message: err.message,
    stack: err.stack,
    requestId: req.id,
    method: req.method,
    url: req.url,
  });
  res.status(status).json({
    success: false,
    error: {
      message: status === 500 ? 'Internal Server Error' : err.message,
      requestId: req.id,
    }
  });
};
