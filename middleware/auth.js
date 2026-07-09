const jwt = require("jsonwebtoken");
const Teacher = require("../models/Teacher"); // Adjust path if needed

// This middleware will verify JWT token and set req.user
module.exports = async (req, res, next) => {
  try {
    // Get token from headers
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const token = authHeader.split(" ")[1]; // Bearer <token>
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = { id: decoded.id, role: decoded.role };

    // Only allow teacher role for live classes
    if (req.user.role !== "teacher") {
      return res.status(403).json({ message: "Access denied: only teachers" });
    }

    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ message: "Token is not valid" });
  }
};