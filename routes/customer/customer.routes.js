const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const customerController = require("../../controllers/customer/customer.controller");

// Get all customers
router.get("/", asyncHandler(customerController.getAllCustomers));

// Get a single customer by ID
router.get("/:id", asyncHandler(customerController.getCustomerById));

// Create a new customer
router.post("/", asyncHandler(customerController.createCustomer));

// Update or delete a customer by ID
router
  .route("/:customerId")
  .patch(asyncHandler(customerController.updateCustomer)) // Update a customer 
// Toggle customer active status
router
  .route("/:customerId/toggle-status")
  .patch(asyncHandler(customerController.toggleCustomerStatus)); // Toggle active status

router.get("/package/:id/subscribers", customerController.getSubscribersByPackage);

router.patch("/:customerId/toggle-delete", asyncHandler(customerController.deleteCustomer));
// Soft delete a customer (toggle isDeleted)

module.exports = router;
