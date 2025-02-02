const mongoose = require("mongoose");

const hostSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    label: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
      match: [/^(https?:\/\/)[^\s/$.?#].[^\s]*$/, "Please enter a valid URL"],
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

  { timestamps: true }
);

const Host = mongoose.model("Host", hostSchema);
module.exports = Host;
