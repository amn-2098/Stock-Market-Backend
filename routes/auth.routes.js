const express = require("express");
const { sendOTP, verifyOTP, register, login, protect } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/register", register);
router.post("/login", login);

router.get("/protected", protect, (req, res) => {
  res
    .status(200)
    .json({ message: "This is a protected route", user: req.user });
});

module.exports = router;
