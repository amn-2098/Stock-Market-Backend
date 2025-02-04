const Customer = require("../../modles/customer/customer.modal");
const upload = require("../../uploads/upload");

// Create a new customer
exports.createCustomer = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      console.error("Upload Error:", err); // Log error
      return res.status(400).json({ error: err.message });
    }

    // Extract form fields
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
      referenceBy,
      joiningForm, // If joiningForm is a file, it's handled below
    } = req.body;

    let packages = [];
    if (req.body.packages) {
      try {
        packages = JSON.parse(req.body.packages); // Parse JSON string to array
        console.log("Parsed packages:", packages); // Debugging log
      } catch (parseError) {
        console.error("Packages Parsing Error:", parseError);
        return res.status(400).json({ error: "Invalid packages format" });
      }
    }

    // Validate required fields
    if (
      !hostName ||
      !firstName ||
      !lastName ||
      !mobileNo ||
      !emailId ||
      !address ||
      !city ||
      !state ||
      !country ||
      !pinNo
    ) {
      return res.status(400).json({ message: "Required fields are missing!" });
    }

    // Check if the customer already exists
    try {
      const existingCustomer = await Customer.findOne({ emailId,mobileNo });
      if (existingCustomer) {
        return res.status(400).json({ message: "Customer already exists!" });
      }

      // Process uploaded files
      const profilePhoto = req.files?.profilePhoto
        ? `/uploads/${req.files.profilePhoto[0].filename}`
        : null;
      const addressProof = req.files?.addressProof
        ? `/uploads/${req.files.addressProof[0].filename}`
        : null;
      const gstCertificate = req.files?.gstCertificate
        ? `/uploads/${req.files.gstCertificate[0].filename}`
        : null;
      const joiningFormFile = req.files?.joiningForm
        ? `/uploads/${req.files.joiningForm[0].filename}`
        : null;

      console.log(req.files); // Debugging log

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
        referenceBy,
        packages,
        // Assign file paths
        profilePhoto,
        addressProof,
        gstCertificate,
        joiningForm: joiningFormFile,
      });

      await customer.save();
      res
        .status(201)
        .json({ message: "Customer created successfully!", customer });
    } catch (err) {
      console.error("Error creating customer:", err); // Log error
      res.status(500).json({ error: err.message });
    }
  });
};

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({})
      .populate("city state country", "name")
      .sort({ createdAt: -1 });
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single customer by ID
exports.getCustomerById = async (req, res) => {
  const { id } = req.params;
  try {
    const customer = await Customer.findById(id).populate(
      "city state country",
      "name"
    );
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

  upload(req, res, async (err) => {
    if (err) {
      console.error("Upload Error:", err); // Log error
      return res.status(400).json({ error: err.message });
    }

    // Extract form fields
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
      referenceBy,
      packages,
    } = req.body;

    try {
      // Find the existing customer by ID
      const existingCustomer = await Customer.findById(customerId);
      if (!existingCustomer) {
        return res.status(404).json({ message: "Customer not found!" });
      }

      // Update fields if they are provided
      if (hostName) existingCustomer.hostName = hostName;
      if (firstName) existingCustomer.firstName = firstName;
      if (lastName) existingCustomer.lastName = lastName;
      if (mobileNo) existingCustomer.mobileNo = mobileNo;
      if (emailId) existingCustomer.emailId = emailId;
      if (address) existingCustomer.address = address;
      if (city) existingCustomer.city = city;
      if (state) existingCustomer.state = state;
      if (country) existingCustomer.country = country;
      if (pinNo) existingCustomer.pinNo = pinNo;
      if (companyName) existingCustomer.companyName = companyName;
      if (companyAddress) existingCustomer.companyAddress = companyAddress;
      if (gstNo) existingCustomer.gstNo = gstNo;
      if (referenceBy) existingCustomer.referenceBy = referenceBy;
      if (packages) existingCustomer.packages = packages;

      // Process uploaded files and update paths if new files are uploaded
      if (req.files?.profilePhoto) {
        existingCustomer.profilePhoto = `/uploads/${req.files.profilePhoto[0].filename}`;
      }
      if (req.files?.addressProof) {
        existingCustomer.addressProof = `/uploads/${req.files.addressProof[0].filename}`;
      }
      if (req.files?.gstCertificate) {
        existingCustomer.gstCertificate = `/uploads/${req.files.gstCertificate[0].filename}`;
      }
      if (req.files?.joiningForm) {
        existingCustomer.joiningForm = `/uploads/${req.files.joiningForm[0].filename}`;
      }

      // Save the updated customer
      const updatedCustomer = await existingCustomer.save();

      res.status(200).json({
        message: "Customer updated successfully!",
        customer: updatedCustomer,
      });
    } catch (err) {
      console.error("Error updating customer:", err); // Log error
      res.status(500).json({ error: err.message });
    }
  });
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
    res
      .status(200)
      .json({ message: "Customer deletion status toggled!", customer });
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
