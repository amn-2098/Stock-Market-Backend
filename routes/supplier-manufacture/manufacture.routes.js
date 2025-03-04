const express = require('express');
const router = express.Router();
const asyncHandler = require("express-async-handler");
const ManufacturerController = require("../../controllers/supplier-manufacture/manufacture.controller")

router
  .route("/")
  .get(asyncHandler(ManufacturerController.getManufacturers)) // Get all manufacturers
  .post(asyncHandler(ManufacturerController.createManufacturer)); // Create a manufacturer

router
  .route("/:manufacturerId")
  .patch(asyncHandler(ManufacturerController.updateManufacturer)) // Update manufacturer details
  .delete(asyncHandler(ManufacturerController.deleteManufacturer)); // Soft delete a manufacturer

module.exports = router;