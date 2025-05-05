const express = require("express");
const {
  sendOtp,
  register,
  getAllUsers,
  loginWithEmail,
  loginWithMobile,
} = require("../../controllers/auth/auth.controller");

const router = express.Router();

router.get("/", getAllUsers);
router.post("/send-otp", sendOtp);
router.post("/register", register);
router.post("/email", loginWithEmail);
router.post("/mobile", loginWithMobile);

module.exports = router;
