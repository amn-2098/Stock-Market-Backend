const Item = require('../../modules/products/items');

// Create Item
exports.createItem = async (req, res) => {
  const { region_id, category_id, item_name, description } = req.body;

  try {
    const image_url = req.file ? `/uploads/${req.file.filename}` : '';

    const item = new Item({ region_id, category_id, item_name, description, image_url });
    await item.save();
    res.status(201).json({ message: 'Item created', item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate('region_id', 'region_name')
      .populate('category_id', 'category_name');
    res.json(items);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
