import React from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  FileText,
  User,
  LogOut,
  BrainCircuit,
  BookOpen,
  X,
  Target,
  Map,
  Code2,
  Building2,
  ClipboardCheck,
  Home,
} from "lucide-react";

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const smartLearnLinks = [
    { to: "/dashboard", icon: LayoutDashboard, text: "Dashboard" },
    { to: "/documents", icon: FileText, text: "Documents & AI" },
    { to: "/flashcards", icon: BookOpen, text: "Flashcards" },
  ];

  const placementLinks = [
    { to: "/assessment", icon: Target, text: "Readiness Analyzer" },
    { to: "/test", icon: ClipboardCheck, text: "Technical Test" },
    { to: "/roadmaps", icon: Map, text: "Subject Roadmaps" },
    { to: "/coding-challenges", icon: Code2, text: "Coding Arena" },
    { to: "/company-prep", icon: Building2, text: "Company Prep" },
  ];

  const renderNavLink = (link) => (
    <NavLink
      key={link.to}
      to={link.to}
      onClick={() => {
        if (isSidebarOpen) toggleSidebar();
      }}
      className={({ isActive }) =>
        `group flex items-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
          isActive
            ? "bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25"
            : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <link.icon
            size={18}
            strokeWidth={2.2}
            className={`transition-transform duration-200 ${
              isActive ? "" : "group-hover:scale-110"
            }`}
          />
          {link.text}
        </>
      )}
    </NavLink>
  );

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity duration-300 ${
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleSidebar}
        aria-hidden="true"
      ></div>

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white/95 backdrop-blur-lg border-r border-slate-200/70 z-50 md:relative md:w-64 md:shrink-0 md:flex md:flex-col md:translate-x-0 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-200/70">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-500/20">
              <BrainCircuit className="text-white" size={20} strokeWidth={2.4} />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none">
                SmartLearn
              </h1>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                AI Study & Prep
              </span>
            </div>
          </Link>
          <button
            onClick={toggleSidebar}
            className="md:hidden text-slate-500 hover:text-slate-800"
          >
            <X size={22} className="cursor-pointer" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5 overflow-y-auto space-y-6">
          <div>
            <p className="px-4 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              AI Study Studio
            </p>
            <div className="space-y-1">{smartLearnLinks.map(renderNavLink)}</div>
          </div>

          <div>
            <p className="px-4 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Placement & Coding
            </p>
            <div className="space-y-1">{placementLinks.map(renderNavLink)}</div>
          </div>

          <div>
            <p className="px-4 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Account
            </p>
            <div className="space-y-1">
              {renderNavLink({ to: "/profile", icon: User, text: "Profile" })}
              {renderNavLink({ to: "/", icon: Home, text: "Explore Home" })}
            </div>
          </div>
        </nav>

        {/* Logout Section */}
        <div className="px-3 py-4 border-t border-slate-200/70">
          <button
            onClick={handleLogout}
            className="group flex items-center gap-3 w-full px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-red-500 hover:text-white rounded-xl transition-all duration-200 cursor-pointer"
          >
            <LogOut
              size={18}
              strokeWidth={2.3}
              className="transition-transform duration-200 group-hover:scale-110"
            />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
