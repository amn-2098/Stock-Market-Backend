// models/Manufacturer.js
const mongoose = require("mongoose");

const ManufacturerSchema = new mongoose.Schema(
  {
    mobileNo: { type: String, required: true },
    companyName: { type: String, required: true },
    emailId: { type: String, required: true, unique: true },
    brandName: { type: String, required: true },
    itemName: { type: String, required: true },
    manufactureName: { type: String, required: true },
    description: { type: String },
    country_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
      required: true,
    },
    state_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    city_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },
    size: { type: Array },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

module.exports = mongoose.model("Manufacturer", ManufacturerSchema);
