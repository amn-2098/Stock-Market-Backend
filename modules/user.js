const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: { type: String },
  phone: { type: String, unique: true },
  otp: { type: String },
  otpExpiresAt: { type: Date },
});

module.exports = mongoose.model("User", userSchema);
