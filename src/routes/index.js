const router = require('express').Router();

router.use('/health', require('./healthRoutes'));
router.use('/items', require('./itemsRoutes'));

module.exports = router;
