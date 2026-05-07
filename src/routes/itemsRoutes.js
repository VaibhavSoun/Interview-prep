const router = require('express').Router();
const items = require('../controllers/itemsController');

router.get('/', items.getAll);
router.get('/:id', items.getOne);
router.post('/', items.create);
router.put('/:id', items.update);
router.delete('/:id', items.remove);

module.exports = router;
