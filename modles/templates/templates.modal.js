const mongoose = require("mongoose");

const TemplateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: [String], required: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  isActive: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Template", TemplateSchema);
