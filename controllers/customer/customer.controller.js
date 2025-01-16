const Customer = require("../../modles/customer/customer.modal");

// Create a new customer
exports.createCustomer = async (req, res) => {
  try {
    const {
      hostName,
      firstName,
      lastName,
      mobileNo,
      emailId,
      address,
      city,
      state,
      country,
      pinNo,
      companyName,
      companyAddress,
      gstNo,
      profilePhoto,
      addressProof,
      gstCertificate,
      referenceBy,
      joiningForm,
      packages,
    } = req.body;

    // Validate required fields
    if (!hostName || !firstName || !lastName || !mobileNo || !emailId || !address || !city || !state || !country || !pinNo) {
      return res.status(400).json({ message: "Required fields are missing!" });
    }

    // Check if the customer already exists
    const existingCustomer = await Customer.findOne({ emailId });
    if (existingCustomer) {
      return res.status(400).json({ message: "Customer already exists!" });
    }

    // Create a new customer
    const customer = new Customer({
      hostName,
      firstName,
      lastName,
      mobileNo,
      emailId,
      address,
      city,
      state,
      country,
      pinNo,
      companyName,
      companyAddress,
      gstNo,
      profilePhoto,
      addressProof,
      gstCertificate,
      referenceBy,
      joiningForm,
      packages,
    });

    await customer.save();
    res.status(201).json({ message: "Customer created successfully!", customer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({}).populate("city state country", "name");
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single customer by ID
exports.getCustomerById = async (req, res) => {
  const { id } = req.params;
  try {
    const customer = await Customer.findById(id).populate("city state country", "name");
    if (!customer) {
      return res.status(404).json({ message: "Customer not found!" });
    }
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a customer
exports.updateCustomer = async (req, res) => {
  const { customerId } = req.params;
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(customerId, req.body, { new: true });
    if (!updatedCustomer) {
      return res.status(404).json({ message: "Customer not found!" });
    }
    res.status(200).json({ message: "Customer updated successfully!", customer: updatedCustomer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft delete a customer (toggle isDeleted)
exports.deleteCustomer = async (req, res) => {
  const { customerId } = req.params;
  try {
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found!" });
    }

    customer.isDeleted = !customer.isDeleted;
    await customer.save();
    res.status(200).json({ message: "Customer deletion status toggled!", customer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle active status
exports.toggleCustomerStatus = async (req, res) => {
  const { customerId } = req.params;
  try {
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found!" });
    }

    customer.isActive = !customer.isActive;
    await customer.save();
    res.status(200).json({ message: "Customer status toggled!", customer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};