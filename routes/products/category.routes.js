const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/products/category.controller');

// Routes
router.post('/add', categoryController.createCategory);
router.get('/', categoryController.getCategories);

module.exports = router;
