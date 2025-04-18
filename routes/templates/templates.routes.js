const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const templateController = require("../../controllers/templates/templates.controller");

router.post("/process", asyncHandler(templateController.processTemplate));

// Create a new template
router.post("/", asyncHandler(templateController.createTemplate));

// Get all templates
router.get("/", asyncHandler(templateController.getAllTemplates));

// Get a single template by ID
router.get("/:id", asyncHandler(templateController.getTemplateById));

// Update a template
router.patch("/:id", asyncHandler(templateController.updateTemplate));

// Delete a template
router.delete("/:id", asyncHandler(templateController.deleteTemplate));

// Toggle isActive status
router.patch("/:id/toggle-status", asyncHandler(templateController.toggleActiveStatus));

// Toggle isDeleted status
router.patch("/:id/toggle-delete", asyncHandler(templateController.toggleDeleteStatus));


module.exports = router;
