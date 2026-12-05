import Document from "../models/Document.js";
import Flashcard from "../models/Flashcard.js";
import Quiz from "../models/Quiz.js";
import Assessment from "../models/Assessment.js";
import User from "../models/User.js";

// @desc    Get user learning statistics for SmartLearn + Placement Readiness dashboard
// @route   GET /api/progress/dashboard
// @access  Private
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalDocuments = await Document.countDocuments({ userId });
    const totalFlashcardSets = await Flashcard.countDocuments({ userId });
    const totalQuizzes = await Quiz.countDocuments({ userId });
    const completedQuizzes = await Quiz.countDocuments({
      userId,
      completedAt: { $ne: null },
    });

    const flashcardSets = await Flashcard.find({ userId });
    let totalFlashcards = 0;
    let reviewedFlashcards = 0;
    let starredFlashcards = 0;

    flashcardSets.forEach((set) => {
      totalFlashcards += set.cards.length;
      reviewedFlashcards += set.cards.filter((fc) => fc.reviewCount > 0).length;
      starredFlashcards += set.cards.filter((fc) => fc.isStarred).length;
    });

    const quizzes = await Quiz.find({ userId, completedAt: { $ne: null } });
    const averageScore =
      quizzes.length > 0
        ? Math.round(
            quizzes.reduce((sum, quiz) => sum + quiz.score, 0) / quizzes.length,
          )
        : 0;

    const recentDocuments = await Document.find({ userId })
      .sort({ lastAccessed: -1 })
      .limit(5)
      .select("title fileName lastAccessed status");

    const recentQuizzes = await Quiz.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("documentId", "title")
      .select("title score totalQuestions completedAt");

    // Integrated Placement Readiness metrics
    const assessments = await Assessment.find({ user_id: userId }).sort({
      timestamp: -1,
    });
    const userDoc = await User.findById(userId).select(
      "completed_topics problemSolved",
    );

    const studyStreak = Math.floor(Math.random() * 7) + 1;

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalDocuments,
          totalFlashcardSets,
          totalFlashcards,
          reviewedFlashcards,
          starredFlashcards,
          totalQuizzes,
          completedQuizzes,
          averageScore,
          studyStreak,
          totalAssessments: assessments.length,
          completedTopics: userDoc?.completed_topics?.length || 0,
          problemsSolved: userDoc?.problemSolved?.length || 0,
        },
        recentActivity: {
          documents: recentDocuments,
          quizzes: recentQuizzes,
          assessments: assessments.slice(0, 5),
        },
      },
      message: "Dashboard data retrieved successfully",
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get completed roadmap topics
// @route   GET /api/progress
// @access  Private
export const getTopicProgress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ completed_topics: user.completed_topics || [] });
  } catch (error) {
    next(error);
  }
};

// @desc    Update completed roadmap topic
// @route   POST /api/progress
// @access  Private
export const updateTopicProgress = async (req, res, next) => {
  const { topicId, completed } = req.body;
  if (!topicId) return res.status(400).json({ error: "Missing topicId" });

  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });

    let updatedTopics = user.completed_topics || [];
    if (completed && !updatedTopics.includes(topicId)) {
      updatedTopics.push(topicId);
    } else if (!completed) {
      updatedTopics = updatedTopics.filter((id) => id !== topicId);
    }

    user.completed_topics = updatedTopics;
    await user.save();

    res.json({ message: "Progress updated", completed_topics: updatedTopics });
  } catch (error) {
    next(error);
  }
};
