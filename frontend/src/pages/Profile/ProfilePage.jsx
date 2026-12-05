import React, { useState, useEffect } from "react";
import PageHeader from "../../components/common/PageHeader";
import Spinner from "../../components/common/Spinner";
import authService from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Lock,
  BookOpen,
  Calendar,
  UserPlus,
  UserMinus,
  Shield,
} from "lucide-react";

const ProfilePage = () => {
  const { user: authUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const [testHistory, setTestHistory] = useState([]);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Admin management state
  const [adminForm, setAdminForm] = useState({ name: "", email: "", password: "" });
  const [deleteEmail, setDeleteEmail] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);

  useEffect(() => {
    const fetchProfileAndHistory = async () => {
      try {
        const res = await authService.getProfile();
        const profile = res.data || res.user;
        setUsername(profile.username || profile.name || "");
        setEmail(profile.email || "");
        setRole(profile.role || authUser?.role || "user");

        const historyRes = await axiosInstance.get(API_PATHS.PLACEMENT.HISTORY);
        setTestHistory(historyRes.data?.history || []);
      } catch (error) {
        toast.error("Failed to fetch profile data.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileAndHistory();
  }, [authUser?.role]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long.");
      return;
    }

    setPasswordLoading(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      toast.success("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      toast.error(error.message || "Failed to change password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    setAdminBusy(true);
    try {
      await axiosInstance.post(API_PATHS.AUTH.REGISTER_ADMIN, adminForm);
      toast.success("Admin created successfully!");
      setAdminForm({ name: "", email: "", password: "" });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to create admin");
    } finally {
      setAdminBusy(false);
    }
  };

  const handleDeleteAdmin = async (e) => {
    e.preventDefault();
    setAdminBusy(true);
    try {
      await axiosInstance.delete(API_PATHS.AUTH.DELETE_ADMIN, {
        data: { email: deleteEmail },
      });
      toast.success("Admin deleted successfully!");
      setDeleteEmail("");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to delete admin");
    } finally {
      setAdminBusy(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader title="Profile & Assessment History" />

      <div className="space-y-6">
        {/* User Information Display */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">
              User Information
            </h3>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Shield className="w-3.5 h-3.5" />
              {role === "admin" ? "Admin Account" : "Student Account"}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Username / Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-neutral-400" />
                </div>
                <p className="w-full h-10 pl-9 pr-3 flex items-center border border-neutral-200 rounded-lg bg-neutral-50 text-sm text-neutral-900">
                  {username}
                </p>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-neutral-400" />
                </div>
                <p className="w-full h-10 pl-9 pr-3 flex items-center border border-neutral-200 rounded-lg bg-neutral-50 text-sm text-neutral-900">
                  {email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Past Technical & Practice Test Results */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-neutral-900">
              Past Technical & Practice Test Results
            </h3>
          </div>
          {testHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-neutral-500 text-xs uppercase">
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Test Type</th>
                    <th className="py-2.5 px-3">Subject</th>
                    <th className="py-2.5 px-3">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {testHistory.map((test) => {
                    const ratio = test.total ? test.score / test.total : 0;
                    const badgeColor =
                      ratio >= 0.7
                        ? "text-emerald-700 bg-emerald-50"
                        : ratio >= 0.5
                          ? "text-amber-700 bg-amber-50"
                          : "text-red-700 bg-red-50";
                    return (
                      <tr key={test._id} className="border-b border-neutral-100">
                        <td className="py-3 px-3 text-neutral-600">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                            {new Date(test.timestamp).toLocaleDateString()}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-medium text-neutral-900">
                          {test.test_type}
                        </td>
                        <td className="py-3 px-3 text-neutral-700">{test.subject}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor}`}
                          >
                            {test.score} / {test.total}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              No placement or technical tests recorded yet.
            </p>
          )}
        </div>

        {/* Change Password Form */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">
            Change Password
          </h3>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full h-10 pl-9 pr-3 border border-neutral-200 rounded-lg bg-white text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-400" />
                  </div>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full h-10 pl-9 pr-3 border border-neutral-200 rounded-lg bg-white text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-neutral-400" />
                  </div>
                  <input
                    type="password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    required
                    className="w-full h-10 pl-9 pr-3 border border-neutral-200 rounded-lg bg-white text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={passwordLoading}
                className="bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold px-6 h-10 rounded-xl shadow-sm transition-all disabled:opacity-50 cursor-pointer text-sm"
              >
                {passwordLoading ? "Changing..." : "Change Password"}
              </button>
            </div>
          </form>
        </div>

        {/* Admin Management Controls */}
        {role === "admin" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
              <h3 className="text-base font-semibold text-neutral-900 flex items-center gap-2 mb-4">
                <UserPlus className="w-4 h-4 text-emerald-600" />
                Add Admin Account
              </h3>
              <form onSubmit={handleAddAdmin} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={adminForm.name}
                  onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                  className="w-full h-10 px-3 border border-neutral-200 rounded-lg text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={adminForm.email}
                  onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                  className="w-full h-10 px-3 border border-neutral-200 rounded-lg text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={adminForm.password}
                  onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                  className="w-full h-10 px-3 border border-neutral-200 rounded-lg text-sm"
                />
                <button
                  type="submit"
                  disabled={adminBusy}
                  className="w-full h-10 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 cursor-pointer"
                >
                  Create Admin
                </button>
              </form>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-xs">
              <h3 className="text-base font-semibold text-neutral-900 flex items-center gap-2 mb-4">
                <UserMinus className="w-4 h-4 text-red-600" />
                Delete Admin Account
              </h3>
              <form onSubmit={handleDeleteAdmin} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="admin@example.com"
                  value={deleteEmail}
                  onChange={(e) => setDeleteEmail(e.target.value)}
                  className="w-full h-10 px-3 border border-neutral-200 rounded-lg text-sm"
                />
                <button
                  type="submit"
                  disabled={adminBusy}
                  className="w-full h-10 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 cursor-pointer"
                >
                  Delete Admin
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
