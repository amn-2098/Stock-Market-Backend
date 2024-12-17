const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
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
  category_name: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  item_name: { type: String, required: true },
  supplier_name: { type: String },
});

module.exports = mongoose.model("Item", ItemSchema);
