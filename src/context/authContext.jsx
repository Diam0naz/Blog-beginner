import React, { createContext, useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

const AuthContext = createContext({});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  // const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("currentUser");
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
      return null;
    }
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);
  
  const signIn = (currentUser) => {
    setUser(currentUser);
    try {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } catch (error) {
      console.error("Failed to save user to localStorage:", error);
    }
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem("currentUser");
    } catch (error) {
      console.error("Failed to remove user from localStorage:", error);
    }
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
