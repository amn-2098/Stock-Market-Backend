const express = require("express");
const router = express.Router();
const orderController = require("../../controllers/customer/order.controller");

// Create Order
router.post("/", orderController.createOrder);

// Get All Orders
router.get("/", orderController.getAllOrders);

// Get Order by ID
router.get("/:orderId", orderController.getOrderById);

// Update Order
router.patch("/:orderId", orderController.updateOrder);

// Delete Order
router.delete("/:orderId", orderController.deleteOrder);

module.exports = router;