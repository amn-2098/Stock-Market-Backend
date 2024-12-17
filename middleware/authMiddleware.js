const jwt = require("jsonwebtoken");
const User = require("../modules/user");

const authenticateUser = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer", " ");

  if (!token) {
    return res.status(401).json({
      error: "Please Authenticate",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).josn({
        error: "Invalid User",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Authentication Failed",
    });
  }
};

module.exports = authenticateUser;
