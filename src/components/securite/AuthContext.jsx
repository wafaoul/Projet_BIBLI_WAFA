//Page  crée pour une simulation d'authentification en l'absence du back end .

import React, { createContext, useState, useContext } from "react";

// Création du contexte
const AuthContext = createContext();

// Fournisseur de contexte
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook pour utiliser le contexte facilement
export const useAuth = () => useContext(AuthContext);
