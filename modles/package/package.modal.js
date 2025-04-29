// package.model.js
const mongoose = require("mongoose");

const PackageSchema = new mongoose.Schema(
  {
    channel: { type: String, required: true },
    type: { type: String, required: true },
    hostName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Host",
      required: true,
    },
    packageName: { type: String, required: true },
    description: { type: String },
    validityDays: { type: Number, required: true },
    price: { type: Number, required: true },
    requiresManualActivation: { type: Boolean, default: false },
    template: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Template",
        required: true,
      },
    ],
    isDeleted: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", PackageSchema);
