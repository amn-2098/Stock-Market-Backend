const mongoose = require("mongoose");

const SupplierSchema = new mongoose.Schema(
  {
    supplierName: { type: String, required: true },
    contactNumber: { type: String, required: true },
    manufacturerName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manufacturer",
      required: true,
    },
    address: { type: String, required: true },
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
    gstNo: { type: String, required: true, unique: true },
    brandName: { type: String, required: true },
    itemName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
    },
    description: { type: String },
    isDeleted: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Supplier", SupplierSchema);
