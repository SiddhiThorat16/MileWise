// E:\Frigga Cloud Company\MileWise\client\src\context\AuthContext.jsx

import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("milewise_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("milewise_token");

    if (!token) {
      setUser(null);
      localStorage.removeItem("milewise_user");
    }
  }, []);

  const saveSession = (data) => {
    localStorage.setItem("milewise_token", data.token);
    localStorage.setItem("milewise_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (formData) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/register", formData);
      saveSession(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);
      saveSession(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("milewise_token");
    localStorage.removeItem("milewise_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user && localStorage.getItem("milewise_token")),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};