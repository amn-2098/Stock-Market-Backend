const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const {
  getNewsVideos,
  toggleIsDraft,
  createNewsVideo,
  updateNewsVideo,
  deleteNewsVideo,
  getNewsVideoById,
  toggleIsDeletedStatus,
  toggleNewsVideoStatus,
} = require("../../controllers/news-modal/newsAndVideo.controller");

// Get all news/videos
router.get("/", getNewsVideos);

// Get a single news/video by ID
router.get("/:id", getNewsVideoById);

// Create a new news/video entry
router.post("/", createNewsVideo);

// Update a news/video entry
router.route("/:newsId").patch(updateNewsVideo).delete(deleteNewsVideo); // Delete a news/video entry

router
  .route("/:newsId/toggle-status")
  .patch(asyncHandler(toggleNewsVideoStatus)); // Toggle price status

// Toggle isDraft status
router.patch("/:newsId/toggle-draft", asyncHandler(toggleIsDraft));

// ✅ Route to toggle isDeleted
router.patch("/:id/toggle-delete", asyncHandler(toggleIsDeletedStatus));

module.exports = router;
