const express = require("express");
const router = express.Router();
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  toggleCategoryStatus,
} = require("../../controllers/products/category.controller");
const asyncHandler = require("express-async-handler");

// Routes
router
  .route("/")
  .get(asyncHandler(getCategories)) // Get all categories
  .post(asyncHandler(createCategory)); // Create a category

router
  .route("/:categoryId")
  .patch(asyncHandler(updateCategory)) // Update category details
  .delete(asyncHandler(deleteCategory)); // Soft delete category

router
  .route("/:categoryId/toggle-status")
  .patch(asyncHandler(toggleCategoryStatus)); // Toggle active status

module.exports = router;
