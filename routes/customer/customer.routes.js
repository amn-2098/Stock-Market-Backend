const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getAllCustomers,
  getCustomerById,
  toggleCustomerStatus,
  getSubscribersByPackage,
} = require("../../controllers/customer/customer.controller");

// Get all customers
router.get("/", asyncHandler(getAllCustomers));

// Get a single customer by ID
router.get("/:id", asyncHandler(getCustomerById));

// Create a new customer
router.post("/", asyncHandler(createCustomer));

// Update or delete a customer by ID
router.route("/:customerId").patch(asyncHandler(updateCustomer)); // Update a customer

// Toggle customer active status
router
  .route("/:customerId/toggle-status")
  .patch(asyncHandler(toggleCustomerStatus)); // Toggle active status

router.get("/package/:id/subscribers", getSubscribersByPackage);

router.patch("/:customerId/toggle-delete", asyncHandler(deleteCustomer));
// Soft delete a customer (toggle isDeleted)

module.exports = router;
