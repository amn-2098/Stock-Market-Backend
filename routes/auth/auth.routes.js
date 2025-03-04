const express = require("express");
const {
  register,
  loginWithEmail,
  loginWithMobile,
  sendOtp,
  getAllUsers,
} = require("../../controllers/auth/auth.controller");

const router = express.Router();

router.get("/", getAllUsers);
router.post("/register", register);
router.post("/email", loginWithEmail);
router.post("/mobile", loginWithMobile);
router.post("/send-otp", sendOtp);

module.exports = router;
