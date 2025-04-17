const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const newsVideoController = require("../../controllers/news-modal/newsAndVideo.controller");

// Get all news/videos
router.get("/", newsVideoController.getNewsVideos);

// Get a single news/video by ID
router.get("/:id", newsVideoController.getNewsVideoById);

// Create a new news/video entry
router.post("/", newsVideoController.createNewsVideo);

// Update a news/video entry
router
  .route("/:newsId")
  .patch(newsVideoController.updateNewsVideo)
  .delete(newsVideoController.deleteNewsVideo); // Delete a news/video entry

router
  .route("/:newsId/toggle-status")
  .patch(asyncHandler(newsVideoController.toggleNewsVideoStatus)); // Toggle price status

  // Toggle isDraft status
  router.patch("/:newsId/toggle-draft", asyncHandler(newsVideoController.toggleIsDraft));

// ✅ Route to toggle isDeleted
router.patch("/:id/toggle-delete", asyncHandler(newsVideoController.toggleIsDeletedStatus));
  
module.exports = router;


