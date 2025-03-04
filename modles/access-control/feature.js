const mongoose = require("mongoose");

const FeatureSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    route: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("feature", FeatureSchema);
