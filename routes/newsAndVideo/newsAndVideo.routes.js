const express = require('express');
const router = express.Router();
const newsVideoController = require('../../controllers/newsAndModal/newsAndVideo.controller');
const upload = require("../../uploads/upload");


// Get all news/videos
router.get('/', newsVideoController.getNewsVideos);

// Get a single news/video by ID
router.get('/:id', newsVideoController.getNewsVideoById);

// Create a new news/video entry
router.post('/', newsVideoController.createNewsVideo);

// Update a news/video entry
router.patch('/:id', upload,newsVideoController.updateNewsVideo);

// Delete a news/video entry
router.delete('/:id', newsVideoController.deleteNewsVideo);

module.exports = router;