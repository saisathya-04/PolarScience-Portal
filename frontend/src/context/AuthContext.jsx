import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('polar_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('polar_user');
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('polar_user');
      }
    }
    setLoading(false);
  }, [token]);

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      const data = response.data;
      setToken(data.token);
      setUser(data);
      localStorage.setItem('polar_token', data.token);
      localStorage.setItem('polar_user', JSON.stringify(data));
      return { success: true, user: data };
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please verify credentials.';
      return { success: false, message: msg };
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const data = response.data;
      setToken(data.token);
      setUser(data);
      localStorage.setItem('polar_token', data.token);
      localStorage.setItem('polar_user', JSON.stringify(data));
      return { success: true, user: data };
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed.';
      return { success: false, message: msg };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('polar_token');
    localStorage.removeItem('polar_user');
  };

  // One-click quick login for presentation / evaluation
  const quickLogin = async (role) => {
    if (role === 'ADMIN') {
      return await login('admin', 'Admin@123');
    } else if (role === 'RESEARCHER') {
      return await login('drsharma', 'Researcher@123');
    } else if (role === 'TEACHER') {
      return await login('teacher', 'Teacher@123');
    } else if (role === 'STUDENT') {
      return await login('student', 'Student@123');
    }
  };

  const isAdmin = user?.role === 'ROLE_ADMIN';
  const isResearcher = user?.role === 'ROLE_RESEARCHER' || isAdmin;
  const isTeacher = user?.role === 'ROLE_TEACHER';
  const isStudent = user?.role === 'ROLE_STUDENT';
  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        quickLogin,
        isAdmin,
        isResearcher,
        isTeacher,
        isStudent,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
