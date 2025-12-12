import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('authUser');
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      // ignore
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    try { localStorage.setItem('authUser', JSON.stringify(userData)); } catch (e) {}
  };

  const logout = () => {
    setUser(null);
    try { localStorage.removeItem('authUser'); } catch (e) {}
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
