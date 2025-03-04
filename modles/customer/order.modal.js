const mongoose = require("mongoose");

// Order Schema (Embedded inside Customer)
const orderSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    totalAmount: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ["Credit Card", "Debit Card", "UPI", "Net Banking", "Cash"],
      required: true,
    },
    paymentDateTime: { type: Date, default: Date.now },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Completed", "Failed", "Refunded"],
      required: true,
    },
    paymentReferenceId: {
      type: String,
    },
    transactionId: { type: String, required: true, unique: true },
    orderHistory: [
      {
        updatedAt: { type: Date, default: Date.now },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Who made the update
        changes: { type: Object }, // Stores changes in key-value format
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
