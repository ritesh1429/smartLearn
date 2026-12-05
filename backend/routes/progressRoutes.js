import express from "express";
import {
  getDashboard,
  getTopicProgress,
  updateTopicProgress,
} from "../controllers/progressController.js";
import protect from "../middleware/auth.js";

const router = express.Router();
router.use(protect);

router.get("/dashboard", getDashboard);
router.get("/", getTopicProgress);
router.post("/", updateTopicProgress);

export default router;
