const Item = require("../../modules/products/items");

// Create Item
exports.createItem = async (req, res) => {
  const {
    country_id,
    state_id,
    city_id,
    category_name,
    item_name,
    supplier_name,
  } = req.body;

  try {
    if (!country_id || !state_id || !city_id || !category_name || !item_name) {
      return res.status(400).json({
        message: "Required Input Missing!",
      });
    }

    const item = new Item({
      country_id,
      state_id,
      city_id,
      category_name,
      item_name,
      supplier_name,
    });
    await item.save();
    res.status(201).json({ message: "Item created", item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Items
exports.getItems = async (req, res) => {
  try {
    const categories = await Item.find()
      .populate("country_id", "name")
      .populate("state_id", "name") // Populate state name
      .populate("city_id", "name")
      .populate("category_name", "category_name");
    res.json(categories);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
