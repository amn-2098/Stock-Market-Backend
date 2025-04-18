const Template = require("../../modles/templates/templates.modal");
const Price = require("../../modles/price/price.modal"); // Import price model
const Item = require("../../modles/products/items"); // Import item model
const City = require("../../modles/location/city.modal");

// Save a new template

exports.createTemplate = async (req, res) => {
  try {
    const { title, content, description } = req.body;

    // Validate input
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    // Check if the template with the same title already exists
    const existingTemplate = await Template.findOne({ title });
    if (existingTemplate) {
      return res
        .status(409)
        .json({ message: "A template with this title already exists" });
    }

    // Create a new template
    const newTemplate = new Template({ title, content, description });
    await newTemplate.save();

    res.status(201).json({
      message: "Template saved successfully",
      template: newTemplate,
    });
  } catch (error) {
    console.error("Error saving template:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};
// Get all templates
exports.getAllTemplates = async (req, res) => {
  try {
    const templates = await Template.find().sort({ createdAt: -1 });
    res.status(200).json(templates);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get a single template by ID
exports.getTemplateById = async (req, res) => {
  try {
    const { id } = req.params;
    const template = await Template.findById(id);

    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }

    res.status(200).json(template);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update a template
exports.updateTemplate = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, description } = req.body;

    const updatedTemplate = await Template.findByIdAndUpdate(
      id,
      { title, content, description },
      { new: true }
    );

    if (!updatedTemplate) {
      return res.status(404).json({ message: "Template not found" });
    }

    res.status(200).json(updatedTemplate);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Delete a template
exports.deleteTemplate = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTemplate = await Template.findByIdAndDelete(id);
    if (!deletedTemplate) {
      return res.status(404).json({ message: "Template not found" });
    }

    res.status(200).json({ message: "Template deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Process a template and replace placeholders
exports.processTemplate = async (req, res) => {
  try {
    const { template, icons } = req.body;

    if (!template || !Array.isArray(template)) {
      return res
        .status(400)
        .json({ message: "Template must be an array of strings" });
    }

    // Default icons
    const defaultIcons = {
      positive: "🔼",
      negative: "🔽",
      noChange: "⏸️",
    };

    // Merge user-provided icons with default ones
    const iconSet = { ...defaultIcons, ...icons };

    let parsedTemplates = [];

    for (let temp of template) {
      const matches = temp.match(/\$\{(.*?)\}/g) || [];
      let itemName = null;
      let staticCityName = null;

      matches.forEach((match) => {
        let key = match.replace("${", "").replace("}", "").trim();
        if (key.toLowerCase() === "change") return;

        if (!itemName) {
          itemName = key;
        } else {
          staticCityName = key;
        }
      });

      if (!itemName || !staticCityName) {
        parsedTemplates.push({
          template: temp,
          error: "Item and static city name required",
        });
        continue;
      }

      // ✅ Case-insensitive search for city and item
      const city = await City.findOne({
        name: { $regex: `^${staticCityName}$`, $options: "i" },
      });
      if (!city) {
        parsedTemplates.push({
          template: temp,
          error: `City '${staticCityName}' not found`,
        });
        continue;
      }

      const item = await Item.findOne({
        item_name: { $regex: `^${itemName}$`, $options: "i" },
      });
      if (!item) {
        parsedTemplates.push({
          template: temp,
          error: `Item '${itemName}' not found`,
        });
        continue;
      }

      const itemData = await Price.findOne({
        city_id: city._id,
        item_id: item._id,
        isActive: true,
      });

      if (!itemData) {
        parsedTemplates.push({ template: temp, error: "Price data not found" });
        continue;
      }

      const { price, change } = itemData;

      // ✅ Determine icon based on `change` value
      let icon = iconSet.noChange;
      if (change > 0) icon = iconSet.positive;
      else if (change < 0) icon = iconSet.negative;

      // ✅ Proper spacing & ensure city is removed completely
      let parsedTemplate = temp
        .replace(new RegExp(`\\s*\\$\{${itemName}\\}\\s*`, "gi"), `${price}`) // Replace item name placeholder with price
        .replace(new RegExp(`\\s*\\$\{${staticCityName}\\}\\s*`, "gi"), "") // Remove city name with extra spaces
        .replace(/\$\{change\}/gi, `${change} ${icon}`) // Replace `change` with value + icon
        .replace(/\s+/g, " ") // Ensures clean spacing
        .trim();

      parsedTemplates.push({ template: parsedTemplate });
    }

    return res.status(200).json({ parsedTemplates });
  } catch (error) {
    console.error("Error processing template:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


exports.toggleActiveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const template = await Template.findById(id);
    if (!template) return res.status(404).json({ message: "Template not found" });

    template.isActive = !template.isActive;
    await template.save();

    res.status(200).json({
      message: `Template ${template.isActive ? "activated" : "deactivated"} successfully`,
      updated: template,
    });
  } catch (error) {
    console.error("Error toggling isActive:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


exports.toggleDeleteStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const template = await Template.findById(id);
    if (!template) return res.status(404).json({ message: "Template not found" });

    template.isDeleted = !template.isDeleted;
    await template.save();

    res.status(200).json({
      message: `Template ${template.isDeleted ? "marked as deleted" : "restored"} successfully`,
      updated: template,
    });
  } catch (error) {
    console.error("Error toggling isDeleted:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
