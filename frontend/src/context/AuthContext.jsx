import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authAPI.login(username, password);
      const token = response.access_token;
      
      localStorage.setItem('token', token);
      
      // Store user info (you might want to fetch user details from API)
      const userData = { username };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Login failed',
      };
    }
  };

  const register = async (userData) => {
    try {
      await authAPI.register(userData);
      // After registration, automatically log in
      return await login(userData.username, userData.password);
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      
      // Handle FastAPI validation errors
      if (error.response?.data?.detail) {
        // If detail is an array (validation errors), format them
        if (Array.isArray(error.response.data.detail)) {
          const errors = error.response.data.detail.map(err => 
            `${err.loc?.join('.')}: ${err.msg}`
          ).join(', ');
          return {
            success: false,
            error: errors || 'Validation failed',
          };
        }
        // If detail is a string
        return {
          success: false,
          error: error.response.data.detail,
        };
      }
      
      // Handle 500 errors with more detail
      if (error.response?.status === 500) {
        const errorMsg = error.response?.data?.detail || 'Server error occurred';
        return {
          success: false,
          error: `Server error: ${errorMsg}. Please check the backend logs.`,
        };
      }
      
      // Handle network errors
      if (error.message) {
        return {
          success: false,
          error: error.message,
        };
      }
      
      return {
        success: false,
        error: 'Registration failed. Please check your connection and try again.',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

