// package.controller.js
const Package = require("../../modles/package/package.modal");

exports.createPackage = async (req, res) => {
  try {
    const newPackage = new Package(req.body);
    await newPackage.save();
    res.status(201).json(newPackage);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getPackages = async (req, res) => {
  try {
    const packages = await Package.find().populate("hostName template");
    res.status(200).json(packages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPackageById = async (req, res) => {
  try {
    const package = await Package.findOne({
      _id: req.params.id,
      isDeleted: false,
    }).populate("host template");
    if (!package) return res.status(404).json({ message: "Package not found" });
    res.status(200).json(package);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updatePackage = async (req, res) => {
  try {
    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("host template");
    if (!updatedPackage)
      return res.status(404).json({ message: "Package not found" });
    res.status(200).json(updatedPackage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    const deletedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (!deletedPackage)
      return res.status(404).json({ message: "Package not found" });
    res.status(200).json({ message: "Package marked as deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// exports.getSubscribersByPackage = async (req, res) => {
//   try {
//     const packageId = req.params.id;

//     const customers = await Package.find({ package: packageId });

//     const formatted = customers.map(c => ({
//       name: c.name,
//       phone: c.phone
//     }));

//     res.status(200).json(formatted);
//   } catch (error) {
//     console.error("Error fetching subscribers:", error);
//     res.status(500).json({ message: "Failed to fetch subscribers" });
//   }
// };


