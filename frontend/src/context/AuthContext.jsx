import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

// Create a "box" to store user info globally
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);   // null = not logged in
  const [loading, setLoading] = useState(true);

  // When app loads, check if user was previously logged in
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);           // save token
    localStorage.setItem('user', JSON.stringify(data));  // save user info
    setUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token'); // remove token from browser
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook so any component can use: const { user } = useAuth()
export const useAuth = () => useContext(AuthContext);