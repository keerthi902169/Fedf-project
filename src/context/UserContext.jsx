import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  const login = (userData, role) => {
    setUser(userData);
    setUserRole(role);
  };

  const logout = () => {
    setUser(null);
    setUserRole(null);
  };

  return (
    <UserContext.Provider value={{ user, userRole, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
