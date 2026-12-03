import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { LogoMark } from "./Logo";

export const nav = [
  { to: "/", label: { fr: "Accueil", en: "Home" } },
  { to: "/expertises", label: { fr: "Expertises", en: "Expertise" } },
  { to: "/a-propos", label: { fr: "À propos", en: "About" } },
  { to: "/references", label: { fr: "Références", en: "Clients" } },
  { to: "/contact", label: { fr: "Contact", en: "Contact" } },
] as const;

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = usePrefs();
  const [open, setOpen] = useState(false);

  const controls = (
    <div className="flex items-center gap-2">
      <div className="flex rounded-full border border-border p-0.5 text-xs font-semibold" role="group" aria-label={t({ fr: "Langue", en: "Language" })}>
        {(["fr", "en"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <button
        onClick={toggleTheme}
        aria-label={theme === "dark" ? t({ fr: "Passer en mode clair", en: "Switch to light mode" }) : t({ fr: "Passer en mode sombre", en: "Switch to dark mode" })}
        className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoMark />
          <span className="text-sm font-bold tracking-[0.2em]">ITGSTORE</span>
          <span className="hidden text-xs tracking-[0.2em] text-muted-foreground sm:inline">CONSULTING</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:bg-secondary"
            >
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">{controls}</div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border px-6 py-4 lg:hidden">
          <nav className="flex flex-col">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 font-display text-2xl">
                {t(n.label)}
              </Link>
            ))}
          </nav>
          <div className="mt-4">{controls}</div>
        </div>
      )}
    </header>
  );
}
