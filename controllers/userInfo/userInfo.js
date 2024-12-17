const UserInfo = require("../../modules/userInfo/userInfo");
const User = require("../../modules/auth/user");

exports.registerUserInfo = async (req, res) => {
  const {
    userId, // User ID from the `users` table
    firstname,
    lastname,
    address,
    companyName,
    companyAddress,
    emailId,
    city,
    state,
    country,
    gstNo,
    category,
    location,
    howDidYouFindUs,
  } = req.body;

  // Validate required fields
  if (
    !userId ||
    !firstname ||
    !lastname ||
    !address ||
    !emailId ||
    !city ||
    !state ||
    !country ||
    !category ||
    !location ||
    !howDidYouFindUs
  ) {
    return res
      .status(400)
      .json({ error: "All required fields must be filled." });
  }

  try {
    // Check if user exists in the `users` table
    const userExists = await User.findById(userId);
    if (!userExists) {
      return res.status(404).json({ error: "User not found." });
    }

    // Save the user information
    const newUserInfo = new UserInfo({
      userId,
      firstname,
      lastname,
      address,
      companyName,
      companyAddress,
      emailId,
      city,
      state,
      country,
      gstNo,
      category,
      location,
      howDidYouFindUs,
    });

    await newUserInfo.save();
    res.status(201).json({ message: "User information saved successfully!" });
  } catch (error) {
    if (error.code === 11000) {
      // Handle duplicate email
      return res.status(400).json({ error: "Email ID already exists." });
    }
    res
      .status(500)
      .json({ error: "An error occurred while saving user info." });
  }
};
