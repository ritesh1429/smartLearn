import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Spinner from "../../components/common/Spinner";
import progressService from "../../services/progressService";
import toast from "react-hot-toast";
import {
  FileText,
  BookOpen,
  BrainCircuit,
  TrendingUp,
  Clock,
  Target,
  Map,
  Code2,
  Building2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await progressService.getDashboardData();
        setDashboardData(data.data);
      } catch (error) {
        toast.error("Failed to fetch dashboard data.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  if (!dashboardData || !dashboardData.overview) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
            <TrendingUp className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-600 text-sm">No dashboard data available.</p>
        </div>
      </div>
    );
  }

  const { overview, recentActivity } = dashboardData;

  const smartLearnStats = [
    {
      label: "Total Documents",
      value: overview.totalDocuments ?? 0,
      icon: FileText,
      gradient: "from-blue-400 to-cyan-500",
      shadowColor: "shadow-blue-500/25",
    },
    {
      label: "Total Flashcards",
      value: overview.totalFlashcards ?? 0,
      icon: BookOpen,
      gradient: "from-purple-400 to-pink-500",
      shadowColor: "shadow-purple-500/25",
    },
    {
      label: "AI Quizzes",
      value: overview.totalQuizzes ?? 0,
      icon: BrainCircuit,
      gradient: "from-emerald-400 to-teal-500",
      shadowColor: "shadow-emerald-500/25",
    },
  ];

  const placementQuickActions = [
    {
      title: "Readiness Analyzer",
      desc: `${overview.totalAssessments ?? 0} assessments completed`,
      to: "/assessment",
      icon: Target,
      badge: "Score & Gap",
    },
    {
      title: "Subject Roadmaps",
      desc: `${overview.completedTopics ?? 0} CS topics mastered`,
      to: "/roadmaps",
      icon: Map,
      badge: "OS · CN · DBMS · DSA",
    },
    {
      title: "Coding Arena",
      desc: `${overview.problemsSolved ?? 0} problems solved`,
      to: "/coding-challenges",
      icon: Code2,
      badge: "Judge0 IDE",
    },
    {
      title: "Company Prep",
      desc: "Targeted interview banks",
      to: "/company-prep",
      icon: Building2,
      badge: "FAANG & Service",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
              SmartLearn Dashboard
            </h1>
            <p className="text-slate-500 text-sm">
              Your AI-powered academic study studio and placement readiness hub
            </p>
          </div>
          <Link
            to="/documents"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-500/25 hover:from-emerald-600 hover:to-teal-600 transition-all self-start"
          >
            <Sparkles className="w-4 h-4" />
            Open AI Study Studio
          </Link>
        </div>

        {/* SmartLearn Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {smartLearnStats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white/85 backdrop-blur-xl border border-slate-200/70 rounded-2xl shadow-lg shadow-slate-200/40 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {stat.label}
                </span>
                <div
                  className={`w-11 h-11 rounded-xl bg-linear-to-br ${stat.gradient} shadow-lg ${stat.shadowColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 tracking-tight">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Placement & Technical Prep Integration */}
        <div className="bg-white/85 backdrop-blur-xl border border-slate-200/70 rounded-2xl shadow-lg shadow-slate-200/40 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Placement & Technical Prep
              </h2>
              <p className="text-xs text-slate-500">
                Continue your technical assessments, coding challenges, and CS roadmaps
              </p>
            </div>
            <Link
              to="/test"
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
            >
              Take Technical Test <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {placementQuickActions.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group p-4 rounded-xl bg-slate-50/70 border border-slate-200/70 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white/85 backdrop-blur-xl border border-slate-200/70 rounded-2xl shadow-lg shadow-slate-200/40 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-slate-600" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
              Recent Activity
            </h3>
          </div>

          {recentActivity &&
          ((recentActivity.documents?.length || 0) > 0 ||
            (recentActivity.quizzes?.length || 0) > 0 ||
            (recentActivity.assessments?.length || 0) > 0) ? (
            <div className="space-y-3">
              {[
                ...(recentActivity.documents || []).map((doc) => ({
                  id: `doc-${doc._id}`,
                  description: doc.title,
                  timestamp: doc.lastAccessed || doc.createdAt,
                  link: `/documents/${doc._id}`,
                  label: "Accessed Document",
                  dot: "from-blue-400 to-cyan-500",
                })),
                ...(recentActivity.quizzes || []).map((quiz) => ({
                  id: `quiz-${quiz._id}`,
                  description: quiz.title,
                  timestamp: quiz.completedAt || quiz.createdAt,
                  link: quiz.completedAt
                    ? `/quizzes/${quiz._id}/results`
                    : `/quizzes/${quiz._id}`,
                  label: quiz.completedAt ? "Completed AI Quiz" : "Created AI Quiz",
                  dot: "from-emerald-400 to-teal-500",
                })),
                ...(recentActivity.assessments || []).map((a) => ({
                  id: `assess-${a._id}`,
                  description: `${a.test_type} — ${a.subject} (${a.score}/${a.total})`,
                  timestamp: a.timestamp,
                  link: "/profile",
                  label: "Placement Assessment",
                  dot: "from-purple-400 to-pink-500",
                })),
              ]
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, 8)
                .map((activity) => (
                  <div
                    key={activity.id}
                    className="group flex items-center justify-between p-4 rounded-xl bg-slate-50/70 border border-slate-200/60 hover:bg-white hover:border-slate-300/70 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className={`w-2 h-2 rounded-full bg-linear-to-r ${activity.dot}`}
                        />
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {activity.label}:{" "}
                          <span className="text-slate-700 font-semibold">
                            {activity.description}
                          </span>
                        </p>
                      </div>
                      <p className="text-xs text-slate-500 pl-4">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                    {activity.link && (
                      <Link
                        to={activity.link}
                        className="ml-4 px-3.5 py-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all whitespace-nowrap"
                      >
                        View
                      </Link>
                    )}
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-100 mb-3">
                <Clock className="w-7 h-7 text-slate-400" />
              </div>
              <p className="text-sm text-slate-600">No recent activity yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                Upload a study PDF or take a technical assessment to see your progress here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
