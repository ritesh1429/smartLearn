import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  BrainCircuit,
  FileText,
  MessageSquare,
  Sparkles,
  BookOpen,
  Target,
  Code2,
  Building2,
  Map,
  Search,
  TrendingUp,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const trendingTopics = [
  "AI PDF Chat",
  "Flashcards",
  "DSA",
  "Google",
  "TCS Ninja",
  "Operating Systems",
  "DBMS",
  "Coding Arena",
];

const essentialsTabs = ["AI Study Studio", "Aptitude", "Programming", "Company Specific"];

const tabCategories = {
  "AI Study Studio": [
    "PDF Document Hub",
    "AI Tutor & Summaries",
    "Smart Revision",
  ],
  Aptitude: [
    "Quantitative Aptitude",
    "Logical Reasoning",
    "Data Interpretation",
    "Verbal Ability",
  ],
  Programming: [
    "Data Structures",
    "Algorithms",
    "Core Subjects",
    "Databases",
  ],
  "Company Specific": [
    "Product Based (FAANG)",
    "Service Based",
    "Startups/Unicorns",
  ],
};

const tabItems = {
  "PDF Document Hub": [
    { name: "Upload & Manage Academic PDFs", url: "/documents" },
    { name: "Embedded Document Reader", url: "/documents" },
    { name: "Your Learning Analytics Dashboard", url: "/dashboard" },
  ],
  "AI Tutor & Summaries": [
    { name: "Chat with Your PDF Documents (Gemini AI)", url: "/documents" },
    { name: "One-Click Structured Summaries", url: "/documents" },
    { name: "Deep Concept Explainer", url: "/documents" },
  ],
  "Smart Revision": [
    { name: "Auto-Generated Flashcard Sets", url: "/flashcards" },
    { name: "AI Multiple-Choice Quiz Generator", url: "/documents" },
    { name: "Placement Readiness Analyzer", url: "/assessment" },
  ],
  "Quantitative Aptitude": ["Ages", "Percentages", "Averages", "Profit and Loss", "Time and Work"],
  "Logical Reasoning": ["Blood Relations", "Direction Sense", "Coding-Decoding", "Number Series"],
  "Data Interpretation": ["Bar Graphs", "Line Charts", "Pie Charts", "Tabular Data"],
  "Verbal Ability": ["Synonyms", "Antonyms", "Sentence Reading", "Comprehension"],
  "Data Structures": ["Arrays", "Linked Lists", "Stacks", "Trees", "Graphs"],
  Algorithms: ["Sorting", "Searching", "Dynamic Programming", "Greedy"],
  "Core Subjects": ["Operating Systems", "Computer Networks", "DBMS", "OOPS"],
  Databases: ["SQL Constraints", "Joins", "Normalization", "Transactions"],
  "Product Based (FAANG)": ["Google", "Amazon", "Microsoft", "Apple", "Netflix"],
  "Service Based": ["TCS Ninja", "Infosys", "Capgemini", "Wipro WILP", "Cognizant GenC"],
  "Startups/Unicorns": ["Zoho", "Zerodha", "Razorpay", "Swiggy"],
};

const faqData = [
  {
    question: "What is SmartLearn?",
    answer:
      "SmartLearn is an all-in-one AI Academic Support & Placement Preparation platform. Upload academic PDFs to chat with Gemini AI, generate summaries, flashcards, and quizzes — and sharpen your career readiness with CS roadmaps, coding challenges, and company prep.",
  },
  {
    question: "How does the AI Document Studio work?",
    answer:
      "Upload any lecture PDF or notes. SmartLearn parses and chunks the text automatically so you can ask context-grounded questions, generate structured summaries, create study flashcards, and take AI-generated MCQ quizzes.",
  },
  {
    question: "Are my placement tests and roadmaps still included?",
    answer:
      "Yes! All Placement Readiness features — Profile Readiness Analysis, Proctored Technical Tests, CS Core Roadmaps, Judge0 Coding Arena, and Company-Specific Question Banks — are integrated right inside SmartLearn.",
  },
  {
    question: "Is SmartLearn free for students?",
    answer:
      "Yes, SmartLearn is built to empower students with unified AI study tools and structured technical preparation in one workspace.",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopTab, setActiveTopTab] = useState("AI Study Studio");
  const [activeSideTab, setActiveSideTab] = useState("PDF Document Hub");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const smartNavigate = (rawQuery) => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return;

    if (q.includes("pdf") || q.includes("doc") || q.includes("chat") || q.includes("summary")) {
      navigate("/documents");
      return;
    }
    if (q.includes("flashcard")) {
      navigate("/flashcards");
      return;
    }
    if (q.includes("coding") || q.includes("arena") || q.includes("problem")) {
      navigate("/coding-challenges");
      return;
    }
    if (q.includes("google") || q.includes("amazon") || q.includes("tcs") || q.includes("zoho") || q.includes("infosys") || q.includes("wipro")) {
      navigate("/company-prep", { state: { focusCompany: rawQuery } });
      return;
    }
    const subjectMap = {
      os: "OS",
      operating: "OS",
      cn: "CN",
      network: "CN",
      dbms: "DBMS",
      database: "DBMS",
      oop: "OOPS",
      dsa: "DSA",
    };
    for (const [k, v] of Object.entries(subjectMap)) {
      if (q.includes(k)) {
        navigate("/roadmaps", { state: { focusSubject: v } });
        return;
      }
    }
    navigate("/documents");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    smartNavigate(searchQuery);
  };

  const categories = tabCategories[activeTopTab] || [];
  const items = tabItems[activeSideTab] || [];

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-emerald-50/30 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
              <BrainCircuit className="w-5 h-5 text-white" strokeWidth={2.4} />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Smart<span className="text-emerald-600">Learn</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <Link to="/documents" className="hover:text-emerald-600 transition-colors">
              AI Documents
            </Link>
            <Link to="/flashcards" className="hover:text-emerald-600 transition-colors">
              Flashcards
            </Link>
            <Link to="/roadmaps" className="hover:text-emerald-600 transition-colors">
              Roadmaps
            </Link>
            <Link to="/coding-challenges" className="hover:text-emerald-600 transition-colors">
              Coding Arena
            </Link>
            <Link to="/company-prep" className="hover:text-emerald-600 transition-colors">
              Company Prep
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-500/25 hover:from-emerald-600 hover:to-teal-600 transition-all"
              >
                Open Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-500/25 hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Based Academic Support & Placement Platform
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
            Study Smarter with{" "}
            <span className="bg-linear-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              SmartLearn AI
            </span>
            <br />
            &amp; Ace Every Placement.
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            Upload your academic PDFs to chat with Gemini AI, generate instant summaries,
            flashcards, and quizzes — paired with CS roadmaps, coding challenges, and readiness analytics.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden mb-8"
          >
            <div className="flex items-center pl-5 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI PDF Chat, Flashcards, DSA, Operating Systems, Google..."
              className="flex-1 px-4 py-4 text-sm sm:text-base text-slate-900 bg-transparent outline-none"
            />
            <button
              type="submit"
              className="px-6 sm:px-8 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm sm:text-base hover:from-emerald-600 hover:to-teal-600 transition-all cursor-pointer"
            >
              Explore
            </button>
          </form>

          {/* Trending pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Trending:
            </span>
            {trendingTopics.map((topic) => (
              <button
                key={topic}
                onClick={() => smartNavigate(topic)}
                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-all cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Core SmartLearn + Placement Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16 text-left">
          {[
            {
              icon: FileText,
              title: "PDF AI Workspace",
              desc: "Upload notes & textbooks, read inline, and chat with context-aware Gemini AI.",
              to: "/documents",
              color: "from-emerald-400 to-teal-500",
            },
            {
              icon: BookOpen,
              title: "AI Flashcards & Quizzes",
              desc: "Generate revision flashcards and MCQ practice quizzes from any PDF in seconds.",
              to: "/flashcards",
              color: "from-blue-400 to-cyan-500",
            },
            {
              icon: Target,
              title: "Readiness Analyzer",
              desc: "Evaluate CGPA, projects, and proctored CS test scores to spot skill gaps.",
              to: "/assessment",
              color: "from-purple-400 to-pink-500",
            },
            {
              icon: Code2,
              title: "Coding & Company Prep",
              desc: "Solve coding problems in an online IDE and master company-specific interview banks.",
              to: "/coding-challenges",
              color: "from-amber-400 to-orange-500",
            },
          ].map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all"
            >
              <div
                className={`w-11 h-11 rounded-xl bg-linear-to-br ${card.color} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}
              >
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">{card.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Explorer */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Everything in One Unified Platform
          </h2>
          <p className="text-slate-600 text-sm">
            Switch between SmartLearn AI Study tools and Placement Readiness tracks
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/40 overflow-hidden">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            {essentialsTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTopTab(tab);
                  setActiveSideTab(tabCategories[tab][0]);
                }}
                className={`flex-1 min-w-36 py-4 px-5 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                  activeTopTab === tab
                    ? "border-emerald-500 text-emerald-600 bg-emerald-50/40"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            <div className="space-y-2 border-r-0 md:border-r border-slate-100 md:pr-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSideTab(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    activeSideTab === cat
                      ? "bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
              {items.map((item, idx) => {
                const isObj = typeof item === "object";
                const label = isObj ? item.name : item;
                const onClick = () => {
                  if (isObj) {
                    navigate(item.url);
                  } else if (activeTopTab === "Company Specific") {
                    navigate("/company-prep", { state: { focusCompany: label } });
                  } else {
                    navigate(`/quiz/${encodeURIComponent(label)}`);
                  }
                };
                return (
                  <button
                    key={idx}
                    onClick={onClick}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-emerald-400 text-left text-sm font-semibold text-slate-800 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span>
                      {isObj || activeTopTab === "Company Specific"
                        ? label
                        : `${label} Quiz`}
                    </span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm">
            Learn how SmartLearn unifies AI learning with placement readiness
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-slate-900 hover:text-emerald-600 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      isOpen ? "rotate-90 text-emerald-600" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4 text-sm text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500">
        SmartLearn — AI Academic Support &amp; Placement Readiness Platform
      </footer>
    </div>
  );
};

export default LandingPage;
