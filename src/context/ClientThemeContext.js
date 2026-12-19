import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ClientThemeContext = createContext({
  theme: "light",
  setTheme: () => {},
});

export const ClientThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("client-theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("client-theme", theme);

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ClientThemeContext.Provider value={value}>
      {children}
    </ClientThemeContext.Provider>
  );
};

export const useClientTheme = () => {
  return useContext(ClientThemeContext);
};