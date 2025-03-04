const Supplier = require("../../modles/supplier-manufacture/supplier.modal");

// Create Supplier
exports.createSupplier = async (req, res) => {
  const {
    supplierName,
    contactNumber,
    manufactureName,
    address,
    country_id,
    city_id,
    state_id,
    gstNo,
    brandName,
    itemName,
    description,
  } = req.body;

  try {
    // Validate required fields
    if (
      !supplierName ||
      !contactNumber ||
      !manufactureName ||
      !address ||
      !country_id ||
      !city_id ||
      !state_id ||
      !gstNo ||
      !brandName ||
      !itemName
    ) {
      return res.status(400).json({ message: "Required Input Missing!" });
    }

    const newSupplier = new Supplier({
      supplierName,
      contactNumber,
      manufactureName,
      address,
      city_id,
      state_id,
      country_id,
      gstNo,
      brandName,
      itemName,
      description,
    });

    await newSupplier.save();
    res.status(201).json({
      message: "Supplier created successfully",
      supplier: newSupplier,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Suppliers
exports.getSuppliers = async (req, res) => {
  try {
    const { city } = req.query; // Filter by city if provided
    const query = city ? { city, isDeleted: false } : { isDeleted: false };

    const suppliers = await Supplier.find(query)
      .sort({ createdAt: -1 })
      .populate("manufactureName", "manufactureName")
      .populate("itemName", "item_name")
      .populate("country_id", "name")
      .populate("state_id", "name")
      .populate("city_id", "name");
    res.status(200).json(suppliers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Supplier
exports.updateSupplier = async (req, res) => {
  const { supplierId } = req.params;
  const update = req.body;

  try {
    if (!supplierId) {
      return res.status(400).json({ message: "Supplier ID is required!" });
    }

    const updatedSupplier = await Supplier.findByIdAndUpdate(
      supplierId,
      update,
      { new: true }
    );

    if (!updatedSupplier) {
      return res.status(404).json({ message: "Supplier not found!" });
    }

    res.status(200).json({
      message: "Supplier updated successfully",
      supplier: updatedSupplier,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle deletion status for a Supplier (Soft Delete)
exports.deleteSupplier = async (req, res) => {
  const { supplierId } = req.params;

  try {
    const supplier = await Supplier.findById(supplierId);

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found!" });
    }

    // Toggle the isDeleted field
    supplier.isDeleted = !supplier.isDeleted;
    await supplier.save();

    res.status(200).json({
      message: "Supplier deletion status updated",
      supplier,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle Active Status
exports.toggleSupplierStatus = async (req, res) => {
  const { supplierId } = req.params;

  try {
    const supplier = await Supplier.findById(supplierId);

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found!" });
    }

    supplier.isActive = !supplier.isActive;
    await supplier.save();

    res.status(200).json({
      message: "Supplier status toggled successfully",
      supplier,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
