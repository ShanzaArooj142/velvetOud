const express = require('express');
const router = express.Router();
const { create, getAll, getById, update, remove } = require('../controller/productController');
const { validateProduct } = require('../middleware/validation');

router.post('/', validateProduct, create);
router.get('/', getAll);
router.get('/:id', getById);
router.put('/:id', validateProduct, update);
router.delete('/:id', remove);

module.exports = router;