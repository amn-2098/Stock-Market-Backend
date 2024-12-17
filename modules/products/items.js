const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  region_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Region', required: true },
  category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  item_name: { type: String, required: true },
  description: { type: String },
  image_url: { type: String }
});

module.exports = mongoose.model('Item', ItemSchema);
