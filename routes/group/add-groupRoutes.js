const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const groupController = require("../../controllers/group/add-group.controller") // Adjust the path as needed

// Route for creating a new group
router.post("/add-groups", groupController.createGroup);

// Route for getting all groups
router.get("/add-groups", groupController.getGroups);

// Route for getting a group by its ID
router.get("/add-groups:id", groupController.getGroupById);

// Route for updating a group by its ID
router.patch("/add-groups/update/:id", groupController.updateGroup);

// Route for toggling the "isActive" status of a group
router.patch("/add-groups/toggle/:id", groupController.activateGroup);

// Route for toggling the "isDeleted" status of a group
router.patch("/add-groups/:id", groupController.deleteGroup);

module.exports = router;
