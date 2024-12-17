const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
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

  category_name: { type: String, required: true },
});

module.exports = mongoose.model("Category", CategorySchema);
