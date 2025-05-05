const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  getManufacturers,
  createManufacturer,
  updateManufacturer,
  deleteManufacturer,
} = require("../../controllers/supplier-manufacture/manufacture.controller");

router
  .route("/")
  .get(asyncHandler(getManufacturers)) // Get all manufacturers
  .post(asyncHandler(createManufacturer)); // Create a manufacturer

router
  .route("/:manufacturerId")
  .patch(asyncHandler(updateManufacturer)) // Update manufacturer details
  .delete(asyncHandler(deleteManufacturer)); // Soft delete a manufacturer

module.exports = router;
