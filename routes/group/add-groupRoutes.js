const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  getGroups,
  updateGroup,
  deleteGroup,
  createGroup,
  getGroupById,
  activateGroup,
} = require("../../controllers/group/add-group.controller"); // Adjust the path as needed

// Route for creating a new group
router.post("/", createGroup);

// Route for getting all groups
router.get("/", getGroups);

// Route for getting a group by its ID
router.get("/:id", getGroupById);

// Route for updating a group by its ID
router.patch("/:id", updateGroup);

// Route for toggling the "isActive" status of a group
router.patch("/toggle/:id", activateGroup);

// Route for toggling the "isDeleted" status of a group
router.patch("/:id", deleteGroup);

module.exports = router;
