const Category = require("../../modules/products/category");

// Create Category
exports.createCategory = async (req, res) => {
  const { country_id, state_id, city_id, category_name } = req.body;

  try {
    if (!country_id || !state_id || !city_id || !category_name) {
      return res.status(400).json({
        message: "Required Input Missing!",
      });
    }

    const category = new Category({
      country_id,
      state_id,
      city_id,
      category_name,
    });
    await category.save();
    res.status(201).json({ message: "Category created", category });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate("country_id", "name")
      .populate("state_id", "name") // Populate state name
      .populate("city_id", "name");
    res.json(categories);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
