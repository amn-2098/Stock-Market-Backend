const express = require("express");
const router = express.Router();
const {
  updateOrder,
  deleteOrder,
  createOrder,
  getAllOrders,
  getOrderById,
} = require("../../controllers/customer/order.controller");

// Create Order
router.post("/", createOrder);

// Get All Orders
router.get("/", getAllOrders);

// Get Order by ID
router.get("/:orderId", getOrderById);

// Update Order
router.patch("/:orderId", updateOrder);

// Delete Order
router.delete("/:orderId", deleteOrder);

module.exports = router;
