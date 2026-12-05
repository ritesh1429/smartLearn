import jwt from "jsonwebtoken";
import User from "../models/User.js";

const SECRET_KEY = () => process.env.JWT_SECRET || "super_secret_dev_key";

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      error: "Not authorized, no token",
      statusCode: 401,
    });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, SECRET_KEY());
    const user = await User.findById(decoded.id).select("-password -password_hash");

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "User not found",
        statusCode: 401,
      });
    }

    req.user = user;
    return next();
  } catch (err) {
    console.error("Auth Middleware Error:", err.message);
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Your token has expired. Please log in again.",
        statusCode: 401,
      });
    }
    return res.status(401).json({
      success: false,
      error: "Not authorized, token failed",
      statusCode: 401,
    });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({
    success: false,
    error: "Access denied. Admin privileges required.",
    statusCode: 403,
  });
};

export default protect;
