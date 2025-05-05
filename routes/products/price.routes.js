const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const {
  getPrices,
  createPrice,
  updatePrice,
  deletePrice,
  getRateByDate,
  hardDeletePrice,
  softDeletePrice,
  getPriceHistory,
  toggleActivePriceStatus,
} = require("../../controllers/products/price.controller");

const router = Router();

router
  .route("/")
  .get(asyncHandler(getPrices)) // Get all prices
  .post(asyncHandler(createPrice)); // Create a price

router
  .route("/:priceId")
  .patch(asyncHandler(updatePrice)) // Update price details
  .delete(asyncHandler(hardDeletePrice)); // hard delete a price

// Route to toggle soft delete status
router.route("/:priceId/toggle-delete").patch(asyncHandler(softDeletePrice)); // Toggle soft delete status

router
  .route("/:priceId/toggle-status")
  .patch(asyncHandler(toggleActivePriceStatus)); // Toggle price status

// Route to fetch price history
router.route("/:priceId/history").get(asyncHandler(getPriceHistory)); // Get price history

// Route to fetch rate by date/month/year
router.route("/:priceId/rate-by-date").get(asyncHandler(getRateByDate)); // Get rate by date/month/year

module.exports = router;
