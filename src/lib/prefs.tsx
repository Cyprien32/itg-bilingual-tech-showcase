import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";
export type Theme = "dark" | "light";
export type T = { fr: string; en: string };

type Prefs = {
  lang: Lang;
  theme: Theme;
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
  t: (v: T) => string;
};

const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const l = localStorage.getItem("itg-lang");
    if (l === "en" || l === "fr") setLangState(l);
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("itg-lang", l);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("itg-theme", next);
      return next;
    });
  }, []);

  const t = useCallback((v: T) => v[lang], [lang]);

  return <Ctx.Provider value={{ lang, theme, setLang, toggleTheme, t }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePrefs outside PrefsProvider");
  return c;
}

/** Runs before paint so the saved theme applies without a flash. */
export const themeBootScript = `try{var t=localStorage.getItem("itg-theme");if(t==="light")document.documentElement.classList.remove("dark")}catch(e){}`;
