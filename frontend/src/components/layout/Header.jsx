import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { User, Menu, Sparkles } from "lucide-react";

const Header = ({ toggleSidebar }) => {
  const { user } = useAuth();
  const displayName = user?.username || user?.name || "Student";

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-white/85 backdrop-blur-xl border-b border-slate-200/70">
      <div className="flex items-center justify-between h-full px-6">
        <button
          onClick={toggleSidebar}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-semibold">
            <Sparkles size={13} />
            SmartLearn AI Active
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/documents"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-linear-to-r from-emerald-500 to-teal-500 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Upload PDF
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-3 pl-3 border-l border-slate-200/70 group"
          >
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-500/20">
              {displayName ? displayName.charAt(0).toUpperCase() : <User size={18} />}
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  {displayName}
                </p>
                {user?.role === "admin" && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-800">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {user?.email || "student@smartlearn.ai"}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
