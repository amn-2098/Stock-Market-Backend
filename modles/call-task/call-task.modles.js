const mongoose = require("mongoose");

const callTaskSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Add index for faster lookups
    },
    customer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      index: true, // Add index for faster lookups
    },
    comment: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true, // Useful if filtering out deleted records
    },
  },
  {
    timestamps: true,
    collection: "call_tasks", // Explicit collection name
  }
);

const CallTask = mongoose.model("CallTask", callTaskSchema);

module.exports = CallTask;
