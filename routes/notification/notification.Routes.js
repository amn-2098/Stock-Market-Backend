const express = require("express");
const router = express.Router();
const {
  createNotification,
  getAllNotifications,
  getNotificationById,
  deleteNotification,
} = require("../../controllers/notification/notification.controller");

// Routes
router.post("/", createNotification);
router.get("/", getAllNotifications);
router.get("/:id", getNotificationById);
router.delete("/:id", deleteNotification);

module.exports = router;
