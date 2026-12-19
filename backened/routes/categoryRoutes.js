const express = require('express');
const router = express.Router();
const { create, getAll, update, remove } = require('../controller/categoryController');
const { validateCategory } = require('../middleware/validation');

router.post('/', validateCategory, create);
router.get('/', getAll);
router.put('/:id', validateCategory, update);
router.delete('/:id', remove);

module.exports = router;