import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  // ✅ Default theme set to "light"
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const appliedTheme = theme === "system" ? getSystemTheme() : theme;
    document.documentElement.setAttribute("data-theme", appliedTheme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
