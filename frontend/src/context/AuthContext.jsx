// src/context/AuthContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  // Auto-authenticate checking local cache on startup
  useEffect(() => {
    const activeUser = localStorage.getItem('user');
    if (activeUser && token) {
      setUser(JSON.parse(activeUser));
    }
    setLoading(false);
  }, [token]);

  // Handle Login submission
  const login = async (email, password) => {
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      
      if (!data.success) throw new Error(data.message || 'Authentication failed');

      // Save credentials into browser local cache memory
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (error) {
      console.error('Auth Login Hook Error:', error.message);
      return { success: false, error: error.message };
    }
  };

  // Handle Registration submission
  const registerAccount = async (name, email, password) => {
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      
      const data = await res.json();
      
      if (!data.success) throw new Error(data.message || 'Registration failed');

      // Auto-login the user by saving credentials immediately
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (error) {
      console.error('Auth Register Hook Error:', error.message);
      return { success: false, error: error.message };
    }
  };

  // Handle Logout sequence
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      login, 
      registerAccount, 
      logout, 
      isAdmin: user?.role === 'admin' 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom utility hook for quick component injection access
export const useAuth = () => useContext(AuthContext);