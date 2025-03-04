const jwt = require("jsonwebtoken");
const User = require("../modles/auth/user");

// const authenticateUser = async (req, res, next) => {
//   const token = req.header("Authorization")?.replace("Bearer", "");

//   if (!token) {
//     return res.status(401).json({
//       error: "Please Authenticate",
//     });
//   }
// console.log(token,"token",process.env.JWT_SECRET)
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.userId);

//     if (!user) {
//       return res.status(401).josn({
//         error: "Invalid User",
//       });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     console.log(error);
//     return res.status(401).json({
//       error: "Authentication Failed",
//     });
//   }
// };


const authenticateUser = async (req, res, next) => {
  try {
    // Ensure Authorization header is present
    if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized. No token provided." });
    }

    // Correctly extract the token
    const token = req.headers.authorization.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "Token missing" });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user from decoded token
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ error: "Invalid User" });
    }

    req.user = user; // Attach user object to request
    next(); // Proceed to next middleware/controller
  } catch (error) {
    return res.status(401).json({ error: "Authentication Failed", details: error.message });
  }
};


// Middleware to verify if the user is SUPER-ADMIN or ADMIN
const isSuperAdminOrAdmin = async (req, res, next) => {
  try {
    // Ensure user is authenticated first
    await authenticateUser(req, res, async () => {
      console.log(req.user.userType,"ss")
      if (req.user.userType !== "SUPER-ADMIN" && req.user.userType !== "ADMIN") {
        return res.status(403).json({
          message:
            "Access denied. Only SUPER-ADMIN and ADMIN can assign tasks.",
        });
      }
      next(); // Proceed if authorized
    });
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Unauthorized. Authentication failed." });
  }
};

module.exports = { authenticateUser, isSuperAdminOrAdmin };
