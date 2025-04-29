const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const groupController = require("../../controllers/group/add-group.controller") // Adjust the path as needed

// Route for creating a new group
router.post("/", groupController.createGroup);

// Route for getting all groups
router.get("/", groupController.getGroups);

// Route for getting a group by its ID
router.get("/:id", groupController.getGroupById);

// Route for updating a group by its ID
router.patch("/:id", groupController.updateGroup);

// Route for toggling the "isActive" status of a group
router.patch("/toggle/:id", groupController.activateGroup);

// Route for toggling the "isDeleted" status of a group
router.patch("/:id", groupController.deleteGroup);

module.exports = router;
