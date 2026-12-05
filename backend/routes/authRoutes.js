import express from "express";
import {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  registerAdmin,
  deleteAdmin,
} from "../controllers/authController.js";
import protect, { isAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected routes (supports both SmartLearn & PlaceReady endpoints)
router.get("/me", protect, getProfile);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/change-password", protect, changePassword);

// Admin routes
router.post("/register-admin", protect, isAdmin, registerAdmin);
router.delete("/delete-admin", protect, isAdmin, deleteAdmin);

export default router;
