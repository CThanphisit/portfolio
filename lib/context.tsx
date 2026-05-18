"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations, type Lang, type Translations } from "./translations";

type Theme = "light" | "dark";

interface AppContextValue {
  lang: Lang;
  theme: Theme;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
  t: Translations;
}

const AppContext = createContext<AppContextValue | null>(null);

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as Lang | null;
    if (savedLang === "en" || savedLang === "th") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }

    const savedTheme = localStorage.getItem("theme") as Theme | null;
    let resolved: Theme;
    if (savedTheme === "light" || savedTheme === "dark") {
      resolved = savedTheme;
    } else {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    setThemeState(resolved);
    applyThemeClass(resolved);
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.cookie = `lang=${l};path=/;max-age=31536000`;
    document.documentElement.lang = l;
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    localStorage.setItem("theme", next);
    applyThemeClass(next);
  }

  return (
    <AppContext.Provider
      value={{ lang, theme, setLang, toggleTheme, t: translations[lang] }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
