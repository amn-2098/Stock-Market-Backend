const Manufacturer = require('../../modles/supplier-brand/manufacture.modal');

// Create Manufacturer
exports.createManufacturer = async (req, res) => {
  const {
    mobileNo,
    companyName,
    emailId,
    brandName,
    itemName,
    description,
    country,
    state,
    city,
    size,
  } = req.body;

  try {
    // Validate required fields
    if (
      !mobileNo ||
      !companyName ||
      !emailId ||
      !brandName ||
      !itemName ||
      !country ||
      !state ||
      !city
    ) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    const newManufacturer = new Manufacturer({
      mobileNo,
      companyName,
      emailId,
      brandName,
      itemName,
      description,
      country,
      state,
      city,
      size,
    });

    await newManufacturer.save();
    res.status(201).json({
      message: "Manufacturer created successfully",
      manufacturer: newManufacturer,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Manufacturers
exports.getManufacturers = async (req, res) => {
  try {
    const { city } = req.query; // Filter by city if provided
    const query = city ? { city, isDeleted: false } : { isDeleted: false };

    const manufacturers = await Manufacturer.find(query);
    res.status(200).json(manufacturers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Manufacturer
exports.updateManufacturer = async (req, res) => {
  const { manufacturerId } = req.params;
  const {
    mobileNo,
    companyName,
    emailId,
    brandName,
    itemName,
    description,
    country,
    state,
    city,
    size,
  } = req.body;

  try {
    // Validate required fields
    if (!manufacturerId) {
      return res.status(400).json({ message: "Manufacturer ID is required!" });
    }

    const updatedManufacturer = await Manufacturer.findByIdAndUpdate(
      manufacturerId,
      {
        mobileNo,
        companyName,
        emailId,
        brandName,
        itemName,
        description,
        country,
        state,
        city,
        size,
      },
      { new: true }
    );

    if (!updatedManufacturer) {
      return res.status(404).json({ message: "Manufacturer not found!" });
    }

    res.status(200).json({
      message: "Manufacturer updated successfully",
      manufacturer: updatedManufacturer,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle deletion status for a Manufacturer (Soft Delete)
exports.deleteManufacturer = async (req, res) => {
  const { manufacturerId } = req.params;

  try {
    const manufacturer = await Manufacturer.findById(manufacturerId);

    if (!manufacturer) {
      return res.status(404).json({ message: "Manufacturer not found!" });
    }

    // Toggle the isDeleted field
    manufacturer.isDeleted = !manufacturer.isDeleted;
    await manufacturer.save();

    res.status(200).json({
      message: "Manufacturer deletion status updated",
      manufacturer,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};