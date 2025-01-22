const mongoose = require("mongoose");

const accessControlSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      require: true,
    },
    accessControl: {
      name: {
        type: String,
        require: true,
      },
      route: {
        type: String,
        require: true,
      },
      status: {
        type: Boolean,
        require: false,
      },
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

module.exports = mongoose.model("Access-Control", accessControlSchema);
