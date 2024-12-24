const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/products/category.controller');
const asyncHandler = require('express-async-handler');

// Routes
router
  .route("/")
  .get(asyncHandler(categoryController.getCategories)) // Get all categories
  .post(asyncHandler(categoryController.createCategory)); // Create a category

router
  .route("/:categoryId")
  .patch(asyncHandler(categoryController.updateCategory)) // Update category details
  .delete(asyncHandler(categoryController.deleteCategory)); // Soft delete category

router
  .route("/:categoryId/toggle-status")
  .patch(asyncHandler(categoryController.toggleCategoryStatus)); // Toggle active status

module.exports = router;
