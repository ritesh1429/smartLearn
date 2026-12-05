import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

// Public pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";

// SmartLearn AI Core pages
import DashboardPage from "./pages/Dashboard/DashboardPage";
import DocumentListPage from "./pages/Documents/DocumentListPage";
import DocumentDetailPage from "./pages/Documents/DocumentDetailPage";
import FlashcardsListPage from "./pages/Flashcards/FlashcardsListPage";
import FlashcardPage from "./pages/Flashcards/FlashcardPage";
import QuizTakePage from "./pages/Quizzes/QuizTakePage";
import QuizResultPage from "./pages/Quizzes/QuizResultPage";
import ProfilePage from "./pages/Profile/ProfilePage";

// Integrated Placement & Coding Prep pages
import AssessmentForm from "./pages/AssessmentForm";
import TechnicalTest from "./pages/TechnicalTest";
import PracticeTest from "./pages/PracticeTest";
import TopicQuiz from "./pages/TopicQuiz";
import ResultsDashboard from "./pages/ResultsDashboard";
import SubjectRoadmap from "./pages/SubjectRoadmap";
import CompanyPrep from "./pages/CompanyPrep";
import CodingChallenges from "./pages/CodingChallenges";
import CodingEnvironment from "./pages/CodingEnvironment";

const PlacementShell = ({ children }) => (
  <div className="placement-workspace">{children}</div>
);

const App = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <p className="text-lg font-medium text-slate-600">Loading SmartLearn...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />}
        />

        {/* Protected SmartLearn + Placement Workspace */}
        <Route element={<ProtectedRoute />}>
          {/* SmartLearn Primary Focus */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/documents" element={<DocumentListPage />} />
          <Route path="/documents/:id" element={<DocumentDetailPage />} />
          <Route path="/flashcards" element={<FlashcardsListPage />} />
          <Route path="/documents/:id/flashcards" element={<FlashcardPage />} />
          <Route path="/quizzes/:quizId" element={<QuizTakePage />} />
          <Route path="/quizzes/:quizId/results" element={<QuizResultPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Integrated Placement & Technical Prep */}
          <Route
            path="/assessment"
            element={
              <PlacementShell>
                <AssessmentForm />
              </PlacementShell>
            }
          />
          <Route
            path="/readiness"
            element={
              <PlacementShell>
                <ResultsDashboard />
              </PlacementShell>
            }
          />
          <Route
            path="/test"
            element={
              <PlacementShell>
                <TechnicalTest />
              </PlacementShell>
            }
          />
          <Route
            path="/practice/:subjectId"
            element={
              <PlacementShell>
                <PracticeTest />
              </PlacementShell>
            }
          />
          <Route
            path="/quiz/:topicId"
            element={
              <PlacementShell>
                <TopicQuiz />
              </PlacementShell>
            }
          />
          <Route
            path="/roadmaps"
            element={
              <PlacementShell>
                <SubjectRoadmap />
              </PlacementShell>
            }
          />
          <Route
            path="/company-prep"
            element={
              <PlacementShell>
                <CompanyPrep />
              </PlacementShell>
            }
          />
          <Route
            path="/coding-challenges"
            element={
              <PlacementShell>
                <CodingChallenges />
              </PlacementShell>
            }
          />
          <Route
            path="/practice/coding/:problemId"
            element={
              <PlacementShell>
                <CodingEnvironment />
              </PlacementShell>
            }
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
};

export default App;
