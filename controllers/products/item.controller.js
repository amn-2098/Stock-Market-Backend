const Item = require("../../modles/products/items");
const Price = require("../../modles/price/price.modal"); // Adjust the path as necessary

// Create Item
exports.createItem = async (req, res) => {
  const { country_id, state_id, city_id, category_id, item_name, sub_item } =
    req.body;

  try {
    // Validate required fields
    if (!country_id || !state_id || !city_id || !category_id || !item_name) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    // Check if item already exists
    const existingItem = await Item.findOne({
      country_id,
      state_id,
      city_id,
      category_id,
      item_name,
      isDeleted: false,
    });

    if (existingItem) {
      return res.status(400).json({ message: "Item already exists!" });
    }

    // Create the Item
    const item = new Item({
      country_id,
      state_id,
      city_id,
      category_id,
      item_name,
      sub_item,
    });
    await item.save();

    // Create a Price entry for the new Item
    const price = new Price({
      category_id,
      item_id: item._id,
      city_id,
      price: 0, // Default price
      change: 0, // Default change
      gstTax: 0, // Default GST
      forex: "USD/INR", // Default forex (can be dynamic if needed)
      delivery: "today", // Default delivery status
      size: "Standard", // Default size
      grade: "Unspecified", // Default grade
      unit: "unit", // Default unit
      sentiment: "neutral", // Default sentiment
      lastUpdated: Date.now(),
    });
    await price.save();

    res
      .status(201)
      .json({ message: "Item created and Price entry added", item, price });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Items
exports.getItems = async (req, res) => {
  try {
    const { category_id } = req.query; // Get category_id from query parameters
    // Build the query object
    const query = category_id
      ? { category_id, isDeleted: false }
      : { isDeleted: false };
    console.log("first", query);

    const items = await Item.find(query)
      .sort({ createdAt: -1 })
      .populate("country_id", "name")
      .populate("state_id", "name")
      .populate("city_id", "name")
      .populate("category_id", "category_name");

    res.status(200).json(items);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update Item
exports.updateItem = async (req, res) => {
  const { itemId } = req.params;
  const { item_name, supplier_name } = req.body;

  try {
    // Validate required fields
    if (!itemId || !item_name) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    const updatedItem = await Item.findByIdAndUpdate(
      itemId,
      { item_name, supplier_name },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found!" });
    }

    res.status(200).json({ message: "Item updated", item: updatedItem });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle deletion status for an Item (Soft Delete)
exports.deleteItem = async (req, res) => {
  const { itemId } = req.params;

  try {
    const item = await Item.findById(itemId);

    if (!item) {
      return res.status(404).json({ message: "Item not found!" });
    }

    // Toggle the isDeleted field
    item.isDeleted = !item.isDeleted;
    await item.save();

    res.status(200).json({ message: "Item deletion status updated", item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle Active Status
exports.toggleItemStatus = async (req, res) => {
  const { itemId } = req.params;

  try {
    const item = await Item.findById(itemId);

    if (!item) {
      return res.status(404).json({ message: "Item not found!" });
    }

    item.isActive = !item.isActive;
    await item.save();

    res.status(200).json({ message: "Item status toggled", item });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
