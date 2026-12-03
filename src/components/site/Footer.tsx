import { Link } from "@tanstack/react-router";
import { contactEmail, offices, services } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { nav } from "./Header";
import { LogoMark } from "./Logo";

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-sm font-bold tracking-[0.2em]">ITGSTORE</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            {t({ fr: "Services, intégration et infrastructures IT depuis l'Afrique centrale vers le monde.", en: "IT services, integration and infrastructure from Central Africa to the world." })}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>{t({ fr: "Expertises", en: "Expertise" })}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/expertises/$slug" params={{ slug: s.slug }} className="text-muted-foreground hover:text-foreground">{t(s.title)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>{t({ fr: "Navigation", en: "Navigation" })}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-muted-foreground hover:text-foreground">{t(n.label)}</Link></li>
            ))}
            <li><Link to="/confidentialite" className="text-muted-foreground hover:text-foreground">{t({ fr: "Confidentialité", en: "Privacy" })}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>{t({ fr: "Agences", en: "Offices" })}</h3>
          <p className="mt-4 text-sm text-muted-foreground">{offices.join(" · ")}</p>
          <a href={`mailto:${contactEmail}`} className="mt-3 block text-sm hover:text-gold">{contactEmail}</a>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} ITGStore Consulting. {t({ fr: "Tous droits réservés.", en: "All rights reserved." })}</p>
      </div>
    </footer>
  );
}
