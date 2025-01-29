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
      type: Number,
      required: true,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    gstTax: {
      type: String,
      required: true,
    },
    forex: {
      type: String,
      trim: true,
    },
    delivery: {
      type: String,
      default: "",
    },
    size: {
      type: String,
      trim: true,
    },
    grade: {
      type: String,
      trim: true,
    },
    unit: {
      type: String,
      trim: true,
      required: true,
    },
    sentiment: {
      type: String,
      trim: true,
      enum: ["positive", "negative", "neutral"],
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
    history: [
      {
        price: Number,
        change: Number,
        updatedAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
    collection: "prices",
  }
);

const Price = mongoose.model("Price", priceSchema);

module.exports = Price;