import React, { createContext, useContext, useState, useMemo, useEffect } from "react";

const ThemeModeContext = createContext();

export const ThemeModeProvider = ({ children }) => {
  // Load from localStorage or default to light
  const stored = localStorage.getItem("themeMode") || "light";
  const [mode, setMode] = useState(stored);

  const switchTheme = () => {
    setMode((prev) => {
      const newMode = prev === "light" ? "dark" : "light";
      localStorage.setItem("themeMode", newMode);
      return newMode;
    });
  };

  // Keep localStorage updated if mode changes externally
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);

  const value = useMemo(() => ({ mode, switchTheme }), [mode]);

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeModeContext);
