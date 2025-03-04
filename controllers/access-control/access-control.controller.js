const AccessControl = require("../../modles/access-control/access-control");

// Assign Permission
exports.assignPermission = async (req, res) => {
  try {
    const { user, features } = req.body; // features will be an array of { feature, permissions }

    // Check if an access control entry for the user exists
    let accessControl = await AccessControl.findOne({ user });

    if (accessControl) {
      // Update existing access control: Merge new features & permissions
      features.forEach(({ feature, permissions }) => {
        const existingFeature = accessControl.features.find(f => f.feature.toString() === feature);

        if (existingFeature) {
          // If feature exists, update permissions
          existingFeature.permissions = permissions;
        } else {
          // If feature does not exist, add it
          accessControl.features.push({ feature, permissions });
        }
      });

      await accessControl.save();
      res.status(200).json(accessControl);
    } else {
      // Create new access control entry
      accessControl = new AccessControl({ user, features });
      await accessControl.save();
      res.status(201).json(accessControl);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get User Permissions
exports.getUserPermissions = async (req, res) => {
  try {
    const userId = req.params.userId;
    const permissions = await AccessControl.find({ user: userId }).populate(
      "features"
    );
    res.status(200).json(permissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
