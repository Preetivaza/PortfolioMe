'use client'

import { P } from "framer-motion/dist/types.d-B_QPEvFK";
import React, { createContext } from "react";
import {  useEffect, useState, useContext } from "react";

// type Theme = "light" | "dark";
// export interface ThemeContextType {
//   theme: Theme;
//   toggleTheme: () => void;
//   setTheme: (theme: Theme) => void;
// }

// const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
// export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
//   const [theme, setThemeState] = useState<Theme>("light");
//   const [mounted, setMounted] = useState(false);

//   //  update the theme

//   const setTheme = (newTheme: Theme) => {
//     setThemeState(newTheme);
//     localStorage.setItem("theme", newTheme);

//     document.documentElement.classList.toggle("dark", newTheme === "dark");

//     //  document.documentElement.classList.toggle("light", newTheme === "light");
//   };

//   // toggle theeme

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme") as Theme | null;
//     const systemTheme = window.matchMedia("(prefers-color-scheme:dark)").matches
//       ? "dark"
//       : "light";
//     const initialTheme = savedTheme || systemTheme;

//     setThemeState(initialTheme);
//     document.documentElement.classList.toggle("dark", initialTheme === "dark");
//     setMounted(true);
//   }, []);

//   // prevent flash of wrong theme
//   if (!mounted) {
//     return null;
//   }

//   return (
//     <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };
// // use custom hook to use the Themecontext
// export function useTheme() {
//   const context = useContext(ThemeContext);
//   if (context === undefined) {
//     throw new Error("usetheme must be used withing a Theme provider");
//   }
//   return context
// }

// "use client";

// import React, { createContext, useEffect, useState, useContext } from "react";

type Theme = "light" | "dark";

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setAppTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  const setAppTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setAppTheme(newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    const initialTheme = savedTheme || systemTheme;

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ theme, setAppTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook to use theme context
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
