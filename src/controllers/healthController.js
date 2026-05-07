const os = require('os');
const config = require('../config');

exports.liveness = (req, res) => {
  res.json({ status: 'ok' });
};

exports.readiness = (req, res) => {
  // Add DB checks here when applicable
  res.json({ status: 'ready' });
};

exports.info = (req, res) => {
  res.json({
    success: true,
    data: {
      app: config.appName,
      version: process.env.npm_package_version || '1.0.0',
      env: config.env,
      hostname: os.hostname(),
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      memory: process.memoryUsage(),
    }
  });
};
