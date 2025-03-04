const Category = require("../../modles/products/category");

// Create Category
exports.createCategory = async (req, res) => {
  const { country_id, state_id, city_id, category_name } = req.body;

  try {
    if (!country_id || !state_id || !city_id || !category_name) {
      return res.status(400).json({
        message: "Required Input Missing!",
      });
    }

    const existingCategory = await Category.findOne({
      country_id,
      state_id,
      city_id,
      category_name,
      isDeleted: false,
    });

    if (existingCategory) {
      return res.status(400).json({ message: "Category already exists!" });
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

// Get All Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .populate("country_id", "name")
      .populate("state_id", "name") // Populate state name
      .populate("city_id", "name");
    res.json(categories);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update Category
exports.updateCategory = async (req, res) => {
  const { categoryId } = req.params;
  const { category_name } = req.body;

  try {
    if (!categoryId || !category_name) {
      return res.status(400).json({
        message: "Required Input Missing!",
      });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      categoryId,
      { category_name },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found!" });
    }

    res
      .status(200)
      .json({ message: "Category updated", category: updatedCategory });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle deletion status for a category (Soft Delete)
exports.deleteCategory = async (req, res) => {
  const { categoryId } = req.params;

  try {
    // Find the category by its ID
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ message: "Category not found!" });
    }

    // Toggle the isDeleted field
    category.isDeleted = !category.isDeleted;
    await category.save();

    res.status(200).json({
      message: "Category deletion status updated",
      category: category,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle Active Status
exports.toggleCategoryStatus = async (req, res) => {
  const { categoryId } = req.params;

  try {
    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({ message: "Category not found!" });
    }

    category.isActive = !category.isActive;
    await category.save();

    res.status(200).json({ message: "Category status toggled", category });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
