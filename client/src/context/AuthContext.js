import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedNewUser = localStorage.getItem('isNewUser');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsNewUser(savedNewUser === 'true');
    }
  }, []);

  const login = (userData, newUserFlag) => {
    setUser(userData);
    setIsNewUser(newUserFlag);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isNewUser', newUserFlag.toString());
  };

  const logout = () => {
    setUser(null);
    setIsNewUser(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isNewUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isNewUser, setIsNewUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
