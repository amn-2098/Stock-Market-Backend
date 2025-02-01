const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const customerController = require("../../controllers/templates/templates.controller");

// Get all customers
router.get("/", asyncHandler(customerController.getAllCustomers));

// Get a single customer by ID
// router.get("/:id", asyncHandler(customerController.getCustomerById));

// Create a new customer
router.post("/", asyncHandler(customerController.createCustomer));

// Update or delete a customer by ID
router
  .route("/:customerId")
  .patch(asyncHandler(customerController.updateCustomer)) // Update a customer
  .delete(asyncHandler(customerController.deleteCustomer)); // Soft delete a customer

// Toggle customer active status
router
  .route("/:customerId/toggle-status")
  .patch(asyncHandler(customerController.toggleCustomerStatus)); // Toggle active status

module.exports = router;
