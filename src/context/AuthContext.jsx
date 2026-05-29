// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../data/allapi";

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null); // full user object
  const [admintoken, setAdmintoken] = useState(() => localStorage.getItem("Admintoken"));
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Sets token in both state and localStorage
  const setToken = (token) => {
    setAdmintoken(token);
    localStorage.setItem("Admintoken", token);
  };

  const logoutAdmin = () => {
    setAdmintoken("");
    setAdmin(null);
    localStorage.removeItem("Admintoken");
  };

  const isLoggedIn = !!admintoken;

  const authenticateAdmin = async () => {
    console.log("🔐 Authenticating with token:", admintoken);
    try {
      const response = await fetch(auth.ADMIN_AUTHORIZATION_FOR_PROFILE, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${admintoken}`,
        },
      });

      if (response.ok) {
        const { user } = await response.json();
        setAdmin(user);
        console.log("✅ Admin user data:", user);
      } else {
        console.warn("⚠️ Token invalid or expired");
        logoutAdmin();
      }
    } catch (error) {
      console.error("❌ Auth error:", error);
      logoutAdmin();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (admintoken) {
      setIsLoading(true);
      authenticateAdmin();
    } else {
      setAdmin(null);
      setIsLoading(false);
    }
  }, [admintoken]);

  return (
    <AuthContext.Provider
      value={{
        admin,
        setAdmin,
        login: setAdmin,
        logoutAdmin,
        admintoken,
        setAdmintoken,
        setToken, // ✅ use this when logging in
        isLoggedIn,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
