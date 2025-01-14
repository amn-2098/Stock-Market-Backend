const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const PriceController = require("../../controllers/products/price.controller");

const router = Router();

// router
//   .route("/")
//   .get(asyncHandler(PriceController.getPrices)) // Get all prices
//   .post(asyncHandler(PriceController.createPrice)); // Create a price

// router
//   .route("/:priceId")
//   .patch(asyncHandler(PriceController.updatePrice)) // Update price details
//   .delete(asyncHandler(PriceController.deletePrice)); // Soft delete a price

// router
//   .route("/:priceId/toggle-status")
//   .patch(asyncHandler(PriceController.togglePriceStatus)); // Toggle price status

// module.exports = router;

router
  .route("/")
  .get(asyncHandler(PriceController.getPrices)) // Get all prices
  .post(asyncHandler(PriceController.createPrice)); // Create a price

router
  .route("/:priceId")
  .patch(asyncHandler(PriceController.updatePrice)) // Update price details
  .delete(asyncHandler(PriceController.deletePrice)); // Soft delete a price

router
  .route("/:priceId/toggle-status")
  .patch(asyncHandler(PriceController.togglePriceStatus)); // Toggle price status

// Route to fetch price history
router
  .route("/:priceId/history")
  .get(asyncHandler(PriceController.getPriceHistory)); // Get price history

// Route to fetch rate by date/month/year
router
  .route("/:priceId/rate-by-date")
  .get(asyncHandler(PriceController.getRateByDate)); // Get rate by date/month/year

module.exports = router;