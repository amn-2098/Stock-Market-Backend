const mongoose = require("mongoose");

const userInfoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  mobileNumber: { type: Number },
  address: { type: String, required: true },
  companyName: { type: String, required: false },
  companyAddress: { type: String, required: false },
  emailId: { type: String, required: true, unique: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  gstNo: { type: String, required: false },
  category: { type: String, required: true },
  location: { type: String, required: true },
  howDidYouFindUs: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("UserInfo", userInfoSchema);