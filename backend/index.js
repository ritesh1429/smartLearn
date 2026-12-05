import dotenv from 'dotenv';
dotenv.config({ override: true });

import fs from 'fs';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './utils/db.js';
import errorHandler from './middleware/errorHandler.js';
import protect, { isAdmin } from './middleware/auth.js';

// Models for inline placement routes
import Assessment from './models/Assessment.js';
import Company from './models/Company.js';

// Route modules
import authRoutes from './routes/authRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import flashcardRoutes from './routes/flashcardRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import codeRoutes from './routes/codeRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Database Connection (existing Placement-Readiness MongoDB cluster)
connectDB();

app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded PDFs
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- SMARTLEARN CORE ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/flashcards', flashcardRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/progress', progressRoutes);

// --- PLACEMENT & TECHNICAL PREP ROUTES ---
app.post('/api/assessments', protect, async (req, res) => {
  const { test_type, subject, score, total } = req.body;
  if (!test_type || !subject || score === undefined || !total) {
    return res.status(400).json({ error: 'Missing assessment data components' });
  }
  try {
    const newAssessment = await Assessment.create({
      user_id: req.user._id,
      test_type,
      subject,
      score,
      total,
    });
    res.status(201).json({ message: 'Assessment saved successfully', id: newAssessment._id });
  } catch (error) {
    console.error('Assessment Save Error:', error);
    res.status(500).json({ error: 'Failed to save assessment' });
  }
});

app.get('/api/dashboard', protect, async (req, res) => {
  try {
    const history = await Assessment.find({ user_id: req.user._id }).sort({ timestamp: -1 });
    res.json({ history });
  } catch (error) {
    console.error('Dashboard Fetch Error:', error);
    res.status(500).json({ error: 'Failed to retrieve dashboard data' });
  }
});

// --- COMPANY PREP ROUTES ---
app.get('/api/companies', protect, async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
});

app.post('/api/companies', protect, isAdmin, async (req, res) => {
  const { id, name, logo, color, roadmap, resources, questions } = req.body;
  try {
    const company = await Company.create({ id, name, logo, color, roadmap, resources, questions });
    res.status(201).json(company);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create company' });
  }
});

app.post('/api/companies/:id/questions', protect, isAdmin, async (req, res) => {
  const { type, difficulty, question, hint } = req.body;
  try {
    const company = await Company.findOne({ id: req.params.id });
    if (!company) return res.status(404).json({ error: 'Company not found' });

    const newQuestion = {
      id: `custom_${Date.now()}`,
      type,
      difficulty,
      question,
      hint,
    };

    company.questions.push(newQuestion);
    await company.save();

    res.status(201).json(company);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add question' });
  }
});

app.delete('/api/companies/:id', protect, isAdmin, async (req, res) => {
  try {
    const company = await Company.findOneAndDelete({ id: req.params.id });
    if (!company) return res.status(404).json({ error: 'Company not found' });
    res.json({ message: 'Company deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete company' });
  }
});

app.delete('/api/companies/:id/questions/:questionId', protect, isAdmin, async (req, res) => {
  try {
    const company = await Company.findOne({ id: req.params.id });
    if (!company) return res.status(404).json({ error: 'Company not found' });

    company.questions = company.questions.filter((q) => q.id !== req.params.questionId);
    await company.save();
    res.json(company);
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete question' });
  }
});

app.get('/api/admin/questions', protect, isAdmin, async (req, res) => {
  res.status(200).json({ message: 'Admin questions route working' });
});

// --- CODE EXECUTION ROUTES ---
app.use('/api/code', protect, codeRoutes);

// Health check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SmartLearn AI Academic & Placement Platform API is running!',
  });
});

// Serve built React frontend in production (single-service Render deployment)
const frontendDistPath = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(path.join(frontendDistPath, 'index.html'))) {
  app.use(express.static(frontendDistPath));
  app.use((req, res, next) => {
    if (
      req.method === 'GET' &&
      !req.path.startsWith('/api') &&
      !req.path.startsWith('/uploads')
    ) {
      return res.sendFile(path.join(frontendDistPath, 'index.html'));
    }
    return next();
  });
} else {
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'SmartLearn AI Academic & Placement Platform API is running!',
    });
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✓ SmartLearn Unified Server running on http://localhost:${PORT}`);
});
