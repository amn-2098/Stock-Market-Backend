const express = require("express");
const {
  register,
  loginWithEmail,
  loginWithMobile,
  sendOtp,
} = require("../../controllers/auth/auth.controller");
// const { registerUserInfo } = require("../../controllers/userInfo/userInfo");

const router = express.Router();

router.post("/register", register);
router.post("/email", loginWithEmail);
router.post("/mobile", loginWithMobile);
router.post("/send-otp", sendOtp);
// router.post("/register-user-info", registerUserInfo);

module.exports = router;
