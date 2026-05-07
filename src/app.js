const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const config = require('./config');
const logger = require('./utils/logger');
const requestId = require('./middleware/requestId');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const routes = require('./routes');

const app = express();

// Security
app.use(helmet());
app.use(cors());
app.disable('x-powered-by');

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: 'Too many requests' } }
}));

// Compression & parsing
app.use(compression());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Logging & request ID
app.use(requestId);
app.use(morgan('combined', { stream: { write: msg => logger.http(msg.trim()) } }));

// API routes
app.use('/api/v1', routes);

// Root
app.get('/', (req, res) => {
  res.json({
    app: config.appName,
    version: '1.0.0',
    docs: '/api/v1/health/info'
  });
});

// 404 & error handlers
app.use(notFound);
app.use(errorHandler);

module.exports = app;
