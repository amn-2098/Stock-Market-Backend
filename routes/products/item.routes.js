const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  getItems,
  createItem,
  updateItem,
  deleteItem,
  toggleItemStatus,
} = require("../../controllers/products/item.controller");

router
  .route("/")
  .get(asyncHandler(getItems)) // Get all items
  .post(asyncHandler(createItem)); // Create an item

router
  .route("/:itemId")
  .patch(asyncHandler(updateItem)) // Update an item
  .delete(asyncHandler(deleteItem)); // Soft delete an item

router.route("/:itemId/toggle-status").patch(asyncHandler(toggleItemStatus));

module.exports = router;
