import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("mart_theme") || "Light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "Dark");
    localStorage.setItem("mart_theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "Dark" ? "Light" : "Dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
