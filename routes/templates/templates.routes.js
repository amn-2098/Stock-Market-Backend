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
router.patch("/:templateId", asyncHandler(templateController.updateTemplate));

// Delete a template
router.delete("/:templateId", asyncHandler(templateController.deleteTemplate));

module.exports = router;
