const mongoose = require("mongoose");

const callHistorySchema = new mongoose.Schema(
  {
    call_task_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CallTask",
      required: true,
      index: true, // Index for faster lookups
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "completed", "failed"], // Define allowed statuses (optional)
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true, // Indexing for performance
    },
  },
  {
    timestamps: true, // `updatedAt` and `createdAt` are automatically handled
    collection: "call_histories", // Explicit collection name
  }
);

const CallHistory = mongoose.model("CallHistory", callHistorySchema);

module.exports = CallHistory;