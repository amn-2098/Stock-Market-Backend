const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  processTemplate,
  createTemplate,
  getAllTemplates,
  getTemplateById,
  updateTemplate,
  deleteTemplate,
  toggleActiveStatus,
  toggleDeleteStatus,
} = require("../../controllers/templates/templates.controller");

router.post("/process", asyncHandler(processTemplate));

// Create a new template
router.post("/", asyncHandler(createTemplate));

// Get all templates
router.get("/", asyncHandler(getAllTemplates));

// Get a single template by ID
router.get("/:id", asyncHandler(getTemplateById));

// Update a template
router.patch("/:id", asyncHandler(updateTemplate));

// Delete a template
router.delete("/:id", asyncHandler(deleteTemplate));

// Toggle isActive status
router.patch("/:id/toggle-status", asyncHandler(toggleActiveStatus));

// Toggle isDeleted status
router.patch("/:id/toggle-delete", asyncHandler(toggleDeleteStatus));

module.exports = router;
