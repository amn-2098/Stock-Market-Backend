const express = require("express");
const {
  assignTask,
  submitFeedback,
  bulkAssignTasks,
  getAssignedTasks,
  getLatestCallList,
  getAssignedCallsByUser,
} = require("../../controllers/call-task/call-task.controller");

const { isSuperAdminOrAdmin } = require("../../middleware/authMiddleware"); // Import role-checking middleware

const router = express.Router();

// Route to fetch the latest call list with status
router.get("/latest", getLatestCallList);

// Route to fetch assigned tasks for a specific user
router.get("/assigned", getAssignedTasks);

// router.get("/assigned", getAssignedCallsByUser);

// Route to submit feedback for a call task
router.post("/submit-feedback", submitFeedback);

// Route to assign a task manually (Only SUPER-ADMIN & ADMIN)
router.post("/assign", isSuperAdminOrAdmin, assignTask);

// Route to bulk assign tasks (Only SUPER-ADMIN & ADMIN)
router.post("/bulk-assign", isSuperAdminOrAdmin, bulkAssignTasks);

module.exports = router;
