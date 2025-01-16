const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const SupplierController = require("../../controllers/supplier-manufacture/supplier.controller")

const router = Router();

router
  .route("/")
  .get(asyncHandler(SupplierController.getSuppliers)) // Get all suppliers
  .post(asyncHandler(SupplierController.createSupplier)); // Create a supplier

router
  .route("/:supplierId")
  .patch(asyncHandler(SupplierController.updateSupplier)) // Update supplier details
  .delete(asyncHandler(SupplierController.deleteSupplier)); // Soft delete a supplier

router
  .route("/:supplierId/toggle-status")
  .patch(asyncHandler(SupplierController.toggleSupplierStatus)); // Toggle supplier status

module.exports = router;