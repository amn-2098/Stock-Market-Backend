const Host = require("../../../modles/setting/hosts/hosts.modal");

// Create a new host
exports.createHost = async (req, res) => {
  try {
    const { name, label, slug, url } = req.body;
    const newHost = new Host({ name, label, slug, url });
    await newHost.save();
    res.status(201).json({ success: true, data: newHost });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all hosts
exports.getHosts = async (req, res) => {
  try {
    const hosts = await Host.find().sort({ createdAt: -1 });
    res.status(200).json(hosts);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get a single host by ID
exports.getHostById = async (req, res) => {
  try {
    const host = await Host.findById(req.params.id);
    if (!host) {
      return res
        .status(404)
        .json({ success: false, message: "Host not found" });
    }
    res.status(200).json(host);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update a host by ID
exports.updateHost = async (req, res) => {
  try {
    const updatedHost = await Host.findById(req.params.id);
    if (!updatedHost) {
      return res
        .status(404)
        .json({ success: false, message: "Host not found" });
    }

    updatedHost.isActive = !updatedHost.isActive;
    updatedHost.save();
    res.status(200).json(updatedHost);
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete a host by ID
exports.deleteHost = async (req, res) => {
  try {
    const deletedHost = await Host.findByIdAndDelete(req.params.id);
    if (!deletedHost) {
      return res
        .status(404)
        .json({ success: false, message: "Host not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Host deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
