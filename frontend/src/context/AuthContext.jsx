import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      if (token && userStr) {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setIsAuthenticated(true);
      } else if (token && !userStr) {
        // Fallback if token came from older PlaceReady login session
        const fallbackUser = {
          name: localStorage.getItem("userName") || "Student",
          username: localStorage.getItem("userName") || "Student",
          role: localStorage.getItem("userRole") || "user",
        };
        setUser(fallbackUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      logout(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = (userData, token) => {
    const normalized = {
      ...userData,
      name: userData.name || userData.username || "Student",
      username: userData.username || userData.name || "Student",
      role: userData.role || "user",
    };
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(normalized));
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userName", normalized.name);
    localStorage.setItem("userRole", normalized.role);

    setUser(normalized);
    setIsAuthenticated(true);
  };

  const logout = (redirect = true) => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");

    setUser(null);
    setIsAuthenticated(false);
    if (redirect) {
      window.location.href = "/";
    }
  };

  const updateUser = (updatedUserData) => {
    const newUserData = { ...user, ...updatedUserData };
    localStorage.setItem("user", JSON.stringify(newUserData));
    if (newUserData.name || newUserData.username) {
      localStorage.setItem("userName", newUserData.name || newUserData.username);
    }
    setUser(newUserData);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateUser,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
