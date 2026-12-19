const express = require('express');
const router = express.Router();
const { create, getAll, update, remove } = require('../controller/subcategoryController');
const { validateSubcategory } = require('../middleware/validation');

router.post('/', validateSubcategory, create);
router.get('/', getAll);
router.put('/:id', validateSubcategory, update);
router.delete('/:id', remove);

module.exports = router;