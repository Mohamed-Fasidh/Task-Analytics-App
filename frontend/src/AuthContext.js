import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  let parsedUser = null;

  try {
    const storedUser = localStorage.getItem("user");
    parsedUser = storedUser ? JSON.parse(storedUser) : null;
  } catch (e) {
    console.error("Invalid user JSON in localStorage, clearing...");
    localStorage.removeItem("user");
    parsedUser = null;
  }

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(parsedUser);

  const login = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
