const { Router } = require("express");
const asyncHandler = require("express-async-handler");
const {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
  toggleSupplierStatus,
} = require("../../controllers/supplier-manufacture/supplier.controller");

const router = Router();

router
  .route("/")
  .get(asyncHandler(getSuppliers)) // Get all suppliers
  .post(asyncHandler(createSupplier)); // Create a supplier

router
  .route("/:supplierId")
  .patch(asyncHandler(updateSupplier)) // Update supplier details
  .delete(asyncHandler(deleteSupplier)); // Soft delete a supplier

router
  .route("/:supplierId/toggle-status")
  .patch(asyncHandler(toggleSupplierStatus)); // Toggle supplier status

module.exports = router;
