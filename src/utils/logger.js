const { createLogger, format, transports } = require('winston');
const config = require('../config');

const logger = createLogger({
  level: config.logLevel,
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json()
  ),
  defaultMeta: { service: config.appName },
  transports: [
    new transports.Console({
      format: config.env === 'development'
        ? format.combine(format.colorize(), format.simple())
        : format.json()
    })
  ]
});

module.exports = logger;
