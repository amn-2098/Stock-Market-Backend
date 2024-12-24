const express = require('express');
const router = express.Router();
const asyncHandler = require("express-async-handler");
const itemController = require('../../controllers/products/item.controller');

router
  .route("/")
  .get(asyncHandler(itemController.getItems)) // Get all items
  .post(asyncHandler(itemController.createItem)); // Create an item

router
  .route("/:itemId")
  .patch(asyncHandler(itemController.updateItem)) // Update an item
  .delete(asyncHandler(itemController.deleteItem)); // Soft delete an item

router
  .route("/:itemId/toggle-status")
  .patch(asyncHandler(itemController.toggleItemStatus)); 

module.exports = router;
