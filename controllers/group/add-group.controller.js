const CustomerGroup = require("../../modles/group/addgroup")

// Create a new CustomerGroup
exports.createGroup = async (req, res) => {
  try {
    const {
      hostname,
      groupName,
      groupDescription,
      primaryCustomer,
      refCustomers,
    } = req.body;

    const group = new CustomerGroup({
      hostname,
      groupName,
      groupDescription,
      primaryCustomer,
      refCustomers,
    });

    const savedGroup = await group.save();
    res.status(201).json(savedGroup);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all CustomerGroups
exports.getGroups = async (req, res) => {
  try {
    console.log("called")
    const groups = await CustomerGroup.find()
      .populate("hostname")
      .populate("primaryCustomer")
      .populate("refCustomers.customer")
      .populate("refCustomers.package")
      .sort({ createdAt: -1 });
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single CustomerGroup by id
exports.getGroupById = async (req, res) => {
  try {
    const group = await CustomerGroup.findById(req.params.id)
      .populate("hostname")
      .populate("primaryCustomer")
      .populate("refCustomers.customer")
      .populate("refCustomers.package");
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateGroup = async (req, res) => {
  try {
    // Retrieve the existing group document
    const group = await CustomerGroup.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Update group fields if they exist in the request body
    if (req.body.groupName !== undefined) {
      group.groupName = req.body.groupName;
    }
    if (req.body.groupDescription !== undefined) {
      group.groupDescription = req.body.groupDescription;
    }
    if (req.body.primaryCustomer !== undefined) {
      group.primaryCustomer = req.body.primaryCustomer;
    }
    if (req.body.refCustomers !== undefined) {
      // Replace the whole refCustomers array with the provided one
      group.refCustomers = req.body.refCustomers;
    }

    // Save the updated document
    const updatedGroup = await group.save();
    res.status(200).json(updatedGroup);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Soft Delete a CustomerGroup by id (set isDeleted to true)
exports.deleteGroup = async (req, res) => {
  try {
    const group = await CustomerGroup.findById(req.params.id);

    group.isDeleted = !group.isDeleted;
    await group.save();
    res.status(200).json({ message: "Group deleted successfully", group });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Activate a CustomerGroup (set isActive to true)
exports.activateGroup = async (req, res) => {
  try {
    const group = await CustomerGroup.findById(req.params.id);
    console.log(req.params,group)
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    group.isActive = !group.isActive;
    await group.save();
    res.status(200).json({ message: "Group activated successfully", group });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};