const Price = require("../../modles/price/price.modal");

// Create Price
exports.createPrice = async (req, res) => {
  const {
    city_id,
    item_id,
    price,
    change,
    gstTax,
    forex,
    delivery,
    size,
    grade,
    unit,
    sentiment,
  } = req.body;

  try {
    // Validate required fields
    if (
      !city_id ||
      price == null ||
      !item_id ||
      change == null ||
      gstTax == null ||
      !unit
    ) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    // Create the Price entry
    const newPrice = new Price({
      city_id,
      item_id,
      price,
      change,
      gstTax,
      forex,
      delivery,
      size,
      grade,
      unit,
      sentiment,
    });

    await newPrice.save();
    res
      .status(201)
      .json({ message: "Price created successfully", price: newPrice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Prices
exports.getPrices = async (req, res) => {
  try {
    const { city_id } = req.query; // Filter by city_id if provided

    const query = city_id ? { city_id } : {};
    const prices = await Price.find(query)
      .sort({ createdAt: -1 })
      .populate("city_id", "name")
      .populate("item_id", "item_name");
    res.status(200).json(prices);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePrice = async (req, res) => {
  const { priceId } = req.params;
  const { price, gstTax, forex, delivery, size, grade, unit } = req.body;

  try {
    // Validate required fields
    if (!priceId || price == null || gstTax == null || !unit) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    const existingPrice = await Price.findById(priceId);

    if (!existingPrice) {
      return res.status(404).json({ message: "Price not found!" });
    }

    // Calculate the change correctly
    const previousPrice = existingPrice.price;
    const changePrice = price - previousPrice; // New price minus old price

    // Determine sentiment based on changePric
    let sentiment = "neutral";
    if (changePrice > 0) {
      sentiment = "positive";
    } else if (changePrice < 0) {
      sentiment = "negative";
    }

    // Add the current price to the history before updating
    existingPrice.history.push({
      price: existingPrice.price,
      change: existingPrice.change,
      updatedAt: new Date(),
    });

    // Update the price
    existingPrice.price = price;
    existingPrice.change = changePrice;
    existingPrice.gstTax = gstTax;
    existingPrice.forex = forex;
    existingPrice.delivery = delivery;
    existingPrice.size = size;
    existingPrice.grade = grade;
    existingPrice.unit = unit;
    existingPrice.sentiment = sentiment;
    existingPrice.lastUpdated = new Date();

    await existingPrice.save();

    res.status(200).json({
      message: "Price updated successfully with history",
      price: existingPrice,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getPriceHistory = async (req, res) => {
  const { priceId } = req.params;

  try {
    const price = await Price.findById(priceId).sort({ createdAt: -1 });

    if (!price) {
      return res.status(404).json({ message: "Price not found!" });
    }

    res.status(200).json({ history: price.history });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle deletion status for a Price (Hard Delete)
exports.hardDeletePrice = async (req, res) => {
  const { priceId } = req.params;

  try {
    const price = await Price.findByIdAndDelete(priceId);

    if (!price) {
      return res.status(404).json({ message: "Price not found!" });
    }

    res.status(200).json({ message: "Price deletion status updated", price });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle deletion status for a Price (Soft Delete)
exports.softDeletePrice = async (req, res) => {
  const { priceId } = req.params;

  try {
    const price = await Price.findById(priceId);

    if (!price) {
      return res.status(404).json({ message: "Price not found!" });
    }

    // Toggle the isDeleted field
    price.isDeleted = !price.isDeleted;
    await price.save();

    res.status(200).json({ message: "Price deletion status updated", price });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle Active Status
exports.toggleActivePriceStatus = async (req, res) => {
  const { priceId } = req.params;

  try {
    const price = await Price.findById(priceId);

    if (!price) {
      return res.status(404).json({ message: "Price not found!" });
    }

    price.isActive = !price.isActive;
    await price.save();

    res
      .status(200)
      .json({ message: "Price status toggled successfully", price });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
