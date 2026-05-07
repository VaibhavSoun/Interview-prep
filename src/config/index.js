require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 8080,
  appName: process.env.APP_NAME || 'production-node-app',
  logLevel: process.env.LOG_LEVEL || 'info',
};
