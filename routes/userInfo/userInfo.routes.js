const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");

const userController = require("../../controllers/userInfo/userInfo.controller");

// User Routes
router.post("/", asyncHandler(userController.createUser));
router.get("/", asyncHandler(userController.getAllUsers));
router.get("/:id", asyncHandler(userController.getUserById));
router.put("/:id", asyncHandler(userController.updateUser));
router.delete("/:id", asyncHandler(userController.deleteUser));

module.exports = router;
