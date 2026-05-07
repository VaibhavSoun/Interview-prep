const router = require('express').Router();
const health = require('../controllers/healthController');

router.get('/live', health.liveness);
router.get('/ready', health.readiness);
router.get('/info', health.info);

module.exports = router;
