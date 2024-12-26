const mongoose = require("mongoose");

const priceSchema = new mongoose.Schema(
  {
    city_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },
    item_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    change: {
      type: Number, // Positive or negative change in price
      required: true,
    },
    lastUpdated: {
      type: Date,
      default: Date.now, // Automatically set the current date & time
    },
    gstTax: {
      type: Number, // GST tax percentage or value
      required: true,
    },
    forex: {
      type: String, // Store foreign exchange info
      trim: true,
    },
    delivery: {
      type: String, // Whether delivery is available or not
      default: "",
    },
    size: {
      type: String, // e.g., size of the product
      trim: true,
    },
    grade: {
      type: String, // e.g., product grade or quality
      trim: true,
    },
    unit: {
      type: String, // e.g., kg, liter, meter, etc.
      trim: true,
      required: true,
    },
    sentiment: {
      type: String, // e.g., positive, negative, neutral
      trim: true,
      enum: ["positive", "negative", "neutral"], // Restrict to specific values
      default: "neutral",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: "prices",
  }
);

const Price = mongoose.model("Price", priceSchema);

module.exports = Price;
