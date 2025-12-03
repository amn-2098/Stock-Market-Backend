const Customer = require("../../modles/customer/customer.modal");
const Order = require("../../modles/customer/order.modal");
const upload = require("../../uploads/upload");

// Create a new customer and an initial order
exports.createCustomer = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message });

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
      totalAmount,
      paymentMethod,
      paymentStatus,
      paymentReferenceId,
    } = req.body;

    if (!hostName || !firstName || !lastName || !mobileNo || !emailId || !address || !city || !state || !country || !pinNo) {
      return res.status(400).json({ message: "Required fields are missing!" });
    }

    try {
      const existingCustomer = await Customer.findOne({ $or: [{ emailId }, { mobileNo }] });
      if (existingCustomer) return res.status(400).json({ message: "Customer already exists!" });

      // Ensure ObjectIds
      const customerData = {
        hostName: hostName?._id || hostName,
        firstName,
        lastName,
        mobileNo,
        emailId,
        address,
        city: city?._id || city,
        state: state?._id || state,
        country: country?._id || country,
        pinNo,
        companyName,
        companyAddress,
        gstNo,
        referenceBy,
        packages: packages?.length ? packages.map(p => p._id || p) : [],
      };

      // Add uploaded files if present
      if (req.files?.profilePhoto) customerData.profilePhoto = `/uploads/${req.files.profilePhoto[0].filename}`.replace(/\\/g, "/");
      if (req.files?.addressProof) customerData.addressProof = `/uploads/${req.files.addressProof[0].filename}`.replace(/\\/g, "/");
      if (req.files?.gstCertificate) customerData.gstCertificate = `/uploads/${req.files.gstCertificate[0].filename}`.replace(/\\/g, "/");
      if (req.files?.joiningForm) customerData.joiningForm = `/uploads/${req.files.joiningForm[0].filename}`.replace(/\\/g, "/");

      const customer = new Customer(customerData);
      await customer.save();

      const order = new Order({
        customerId: customer._id,
        totalAmount: totalAmount || 500,
        paymentMethod: paymentMethod || "Credit Card",
        paymentStatus: paymentStatus || "Pending",
        paymentReferenceId: paymentReferenceId || null,
        transactionId: `TXN${Date.now()}`,
      });

      await order.save();

      res.status(201).json({ message: "Customer created successfully!", customer, order });
    } catch (err) {
      console.error("Error creating customer:", err);
      res.status(500).json({ error: err.message });
    }
  });
};

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({})
      .populate("city state country hostName packages", "name packageName")
      .populate("referenceBy", "firstName lastName")  // <-- populate referenceBy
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

// exports.getSubscribersByPackage = async (req, res) => {
//   try {
//     const packageId = req.params.id;

//     // Find customers whose packages array includes the given ID
//     const customers = await Customer.find({ packages: { $in: [packageId] } });

//     const formatted = customers.map((c) => ({
//       name: `${c.firstName} ${c.lastName}`,
//       phone: c.mobileNo,
//     }));

//     res.status(200).json(formatted);
//   } catch (error) {
//     console.error("Error fetching subscribers:", error);
//     res.status(500).json({ message: "Failed to fetch subscribers" });
//   }
// };


exports.getSubscribersByPackage = async (req, res) => {
  try {
    const packageId = req.params.id;

    // Filter customers where packages array includes the selected package ID
    const customers = await Customer.find({ packages: { $in: [packageId] } });

    const formatted = customers.map((c) => ({
      name: `${c.firstName} ${c.lastName}`,
      phone: c.mobileNo,
    }));

    res.status(200).json(formatted);
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    res.status(500).json({ message: "Failed to fetch subscribers" });
  }
};
