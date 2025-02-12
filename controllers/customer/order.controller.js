const mongoose = require("mongoose");
const Order = require("../../modles/customer/order.modal");
const Customer = require("../../modles/customer/customer.modal");
const User = require("../../modles/auth/user");

// 📌 Create a new order for a customer
exports.createOrder = async (req, res) => {
  try {
    const { customerId, totalAmount, paymentMethod, paymentStatus, paymentReferenceId } = req.body;

    // Validate required fields
    if (!customerId || !totalAmount || !paymentMethod || !paymentStatus) {
      return res.status(400).json({ message: "Required fields are missing!" });
    }

    // Check if customer exists
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found!" });
    }

    // Generate unique transaction ID
    const transactionId = `TXN${Date.now()}`;

    // Create order object
    const order = new Order({
      customerId,
      totalAmount,
      paymentMethod,
      paymentReferenceId: paymentReferenceId || null,
      paymentStatus,
      transactionId,
    });

    // Save order
    await order.save();

    res.status(201).json({ message: "Order created successfully!", order });
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
    .populate({
      path: "customerId",
      select: "firstName lastName emailId mobileNo packages",
      populate: {
        path: "packages",
        model: "Package", // Ensure this matches your Mongoose model name
      },
    })
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get an order by ID
exports.getOrderById = async (req, res) => {
  const { orderId } = req.params;
  try {
    const order = await Order.findById(orderId).populate(
      "customerId",
      "firstName lastName emailId mobileNo"
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found!" });
    }

    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Update an order and maintain history

exports.updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { updatedBy, ...updatedFields } = req.body;

    // Validate if orderId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ message: "Invalid Order ID" });
    }

    // Validate if updatedBy is a valid ObjectId
    if (updatedBy && !mongoose.Types.ObjectId.isValid(updatedBy)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    // Find the order
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found!" });

    // Verify if the user exists
    let user = null;
    if (updatedBy) {
      user = await User.findById(updatedBy);
      if (!user) {
        return res.status(404).json({ message: "User not found!" });
      }
    }

    // Capture all previous data before updating
    const previousState = {
      updatedAt: new Date(),
      updatedBy: updatedBy ? new mongoose.Types.ObjectId(updatedBy) : null,
      changes: {
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        paymentReferenceId: order.paymentReferenceId,
        transactionId: order.transactionId,
      },
    };

    // Push the previous state to orderHistory before updating the main order
    order.orderHistory.push(previousState);

    // Update the order fields with the new data
    Object.keys(updatedFields).forEach((key) => {
      order[key] = updatedFields[key];
    });

    await order.save(); // Save the updated order

    // Populate the updatedBy field in orderHistory when returning response
    const populatedOrder = await Order.findById(orderId).populate("orderHistory.updatedBy", "firstName lastName emailId");

    res.status(200).json({ message: "Order updated successfully!", order: populatedOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 📌 Delete an order
exports.deleteOrder = async (req, res) => {
  const { orderId } = req.params;
  try {
    const order = await Order.findByIdAndDelete(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found!" });
    }

    res.status(200).json({ message: "Order deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};