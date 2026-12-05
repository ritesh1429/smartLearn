import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const SECRET_KEY = () => process.env.JWT_SECRET || "super_secret_dev_key";

const generateToken = (user) => {
  const displayName = user.username || user.name || "Student";
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      name: displayName,
      username: displayName,
      role: user.role || "user",
    },
    SECRET_KEY(),
    { expiresIn: process.env.JWT_EXPIRE || "7d" },
  );
};

const formatUser = (user) => {
  const displayName = user.username || user.name || "Student";
  return {
    id: user._id,
    _id: user._id,
    name: displayName,
    username: displayName,
    email: user.email,
    role: user.role || "user",
    profileImage: user.profileImage || null,
    completed_topics: user.completed_topics || [],
    problemSolved: user.problemSolved || [],
    createdAt: user.createdAt || user.created_at,
    updatedAt: user.updatedAt,
  };
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const { username, name, email, password } = req.body;
    const displayName = (username || name || "").trim();
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!displayName || !normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        error: "Name/username, email, and password are required",
        statusCode: 400,
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: "Password must be at least 6 characters long",
        statusCode: 400,
      });
    }

    const existingEmail = await User.findOne({ email: normalizedEmail });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        error: "Email already registered",
        statusCode: 409,
      });
    }

    const existingUsername = await User.findOne({ username: displayName });
    if (existingUsername) {
      return res.status(409).json({
        success: false,
        error: "Username already taken",
        statusCode: 409,
      });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: displayName,
      username: displayName,
      email: normalizedEmail,
      password_hash: hashed,
      password: hashed,
      role: "user",
    });

    const token = generateToken(user);
    const formatted = formatUser(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: formatted,
      data: {
        user: formatted,
        token,
      },
      statusCode: 201,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        error: "Please provide email and password",
        statusCode: 400,
      });
    }

    const user = await User.findOne({
      email: { $regex: new RegExp(`^${normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
        statusCode: 401,
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
        statusCode: 401,
      });
    }

    const token = generateToken(user);
    const formatted = formatUser(user);

    res.status(200).json({
      success: true,
      message: "Login successfully",
      token,
      user: formatted,
      data: {
        user: formatted,
        token,
      },
      statusCode: 200,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user profile (/api/auth/profile & /api/auth/me)
// @route   GET /api/auth/profile | GET /api/auth/me
// @access  Private
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password -password_hash");
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
        statusCode: 404,
      });
    }

    const formatted = formatUser(user);
    res.status(200).json({
      success: true,
      user: formatted,
      data: formatted,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const { username, name, email, profileImage } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const newName = (username || name || "").trim();
    if (newName) {
      user.username = newName;
      user.name = newName;
    }
    if (email) user.email = email.toLowerCase().trim();
    if (profileImage !== undefined) user.profileImage = profileImage;

    await user.save();
    const formatted = formatUser(user);

    res.status(200).json({
      success: true,
      user: formatted,
      data: formatted,
      message: "Profile Updated Successfully",
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Change user password
// @route   POST /api/auth/change-password
// @access  Private
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: "Please provide current and new password",
        statusCode: 400,
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        error: "New password must be at least 6 characters long",
        statusCode: 400,
      });
    }

    const user = await User.findById(req.user._id).select("+password");
    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Current password is incorrect",
        statusCode: 401,
      });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    user.password_hash = hashed;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Register an admin user
// @route   POST /api/auth/register-admin
// @access  Private (Admin)
export const registerAdmin = async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    const displayName = (name || username || "").trim();
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !password || !displayName) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ error: "Email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newAdmin = await User.create({
      name: displayName,
      username: displayName,
      email: normalizedEmail,
      password_hash: passwordHash,
      password: passwordHash,
      role: "admin",
    });

    res.status(201).json({
      message: "Admin created successfully",
      user: formatUser(newAdmin),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an admin user
// @route   DELETE /api/auth/delete-admin
// @access  Private (Admin)
export const deleteAdmin = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const normalizedEmail = email.toLowerCase().trim();
    if (normalizedEmail === req.user.email.toLowerCase()) {
      return res.status(403).json({ error: "You cannot delete your own admin account" });
    }

    const user = await User.findOne({ email: normalizedEmail, role: "admin" });
    if (!user) return res.status(404).json({ error: "Admin not found with that email" });

    await User.deleteOne({ _id: user._id });
    res.json({ message: `Admin ${normalizedEmail} deleted successfully` });
  } catch (error) {
    next(error);
  }
};
