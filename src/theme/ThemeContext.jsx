import { createContext, useContext, useEffect, useMemo, useState } from "react";

const THEME_KEYS = ["default", "stars", "bubbles", "constellation"];

const ThemeContext = createContext({ theme: "default", setTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem("app_theme");
      return THEME_KEYS.includes(stored) ? stored : "default";
    } catch {
      return "default";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("app_theme", theme);
      document.documentElement.dataset.theme = theme;
    } catch {}
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes: THEME_KEYS }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};


