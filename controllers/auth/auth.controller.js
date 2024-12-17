const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../modules/auth/user");
const Otp = require("../../modules/auth/otp");
const axios = require("axios");

// Register
exports.register = async (req, res) => {
  const { name, email, password, mobile, userType } = req.body;

  if (!name || !email || !password || !mobile || !userType)
    return res.status(400).send("All fields are required");

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      mobile,
      userType,
    });
    await user.save();
    return res.status(201).send("User registered successfully");
  } catch (err) {
    return res.status(400).send(err.message);
  }
};

// Login with email and password
exports.loginWithEmail = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).send("All fields are required");

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send("User not found");

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) return res.status(400).send("Invalid credentials");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    return res.status(200).send({ token, user });
  } catch (err) {
    return res.status(400).send(err.message);
  }
};

// Login with mobile and OTP
exports.loginWithMobile = async (req, res) => {
  const { mobile, otp, userType } = req.body;

  if (!mobile || !otp || !userType)
    return res.status(400).send("All fields are required");

  try {
    const otpRecord = await Otp.findOne({ mobile, otp });
    if (!otpRecord) return res.status(400).send("Invalid or expired OTP");

    const user = await User.findOne({ mobile, userType });
    if (!user) return res.status(404).send("User not found");

    const token = jwt.sign(
      { id: user._id, userType: user.userType },
      process.env.JWT_SECRET
    );
    return res.status(200).send({ token, user });
  } catch (err) {
    return res.status(400).send(err.message);
  }
};

// Send OTP
exports.sendOtp = async (req, res) => {
  const { mobile } = req.body;

  if (!mobile) {
    return res.status(400).send("Mobile number is required");
  }

  try {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.updateOne({ mobile }, { otp }, { upsert: true });

    const apiKey = process.env.TEXTLOCAL_API_KEY;
    const sender = "PrimeDepth"; // Your approved sender ID
    const message = `Your OTP is ${otp}`;
    console.log(apiKey, "apiKey");

    // Make a POST request to Textlocal API
    const response = await axios.post("https://api.textlocal.in/send/", null, {
      params: {
        apiKey,
        sender,
        numbers: mobile,
        message,
      },
    });
    console.log(response?.data);
    // Check the API response
    if (response.data.status === "success") {
      return res.status(200).send("OTP sent successfully");
    } else {
      return res
        .status(400)
        .send(response.data.errors[0]?.message || "Failed to send OTP");
    }
  } catch (err) {
    return res.status(500).send("Server error: " + err.message);
  }
};
