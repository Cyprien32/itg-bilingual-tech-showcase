import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { offices, references, services } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [ { title: "ITGStore Consulting — Services & infrastructures IT" }, { name: "description", content: "Intégrateur IT premium : externalisation, monétique, cloud, infrastructures et support en Afrique centrale et en Europe." }, { property: "og:title", content: "ITGStore Consulting — Services & infrastructures IT" }, { property: "og:description", content: "Intégrateur IT premium : externalisation, monétique, cloud, infrastructures et support en Afrique centrale et en Europe." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Home,
});

function Home() {
  const { t } = usePrefs();
  const stats = [
    { v: "4", l: t({ fr: "agences", en: "offices" }) },
    { v: "44", l: t({ fr: "pays couverts en support", en: "countries supported" }) },
    { v: "16+", l: t({ fr: "grands comptes", en: "major accounts" }) },
    { v: "N1–N3", l: t({ fr: "niveaux de support", en: "support levels" }) },
  ];
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-grid">
        <div className="absolute inset-0 bg-glow" />
        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 md:pt-36">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t({ fr: "Services · Intégration · Infrastructures IT", en: "Services · Integration · IT infrastructure" })}
          </p>
          <h1 className="mt-6 max-w-5xl text-5xl leading-[1.02] md:text-8xl">
            {t({ fr: "L'infrastructure qui fait ", en: "The infrastructure that keeps " })}
            <em className="text-gold">{t({ fr: "avancer", en: "Africa's" })}</em>
            {t({ fr: " les entreprises d'Afrique.", en: " businesses moving." })}
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            {t({
              fr: "Depuis Douala, Yaoundé, Niamey et Paris, ITGStore conçoit, intègre et exploite les systèmes critiques des banques, opérateurs et institutions de la sous-région.",
              en: "From Douala, Yaoundé, Niamey and Paris, ITGStore designs, integrates and runs the critical systems of the region's banks, operators and institutions.",
            })}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              {t({ fr: "Parler à un expert", en: "Talk to an expert" })} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/expertises" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary">
              {t({ fr: "Nos expertises", en: "Our expertise" })}
            </Link>
          </div>
          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="bg-background p-6">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-4xl text-gold">{s.v}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t({ fr: "Expertises", en: "Expertise" })}</p>
            <h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">{t({ fr: "Cinq métiers, une seule exigence.", en: "Five disciplines, one standard." })}</h2>
          </div>
          <Link to="/expertises" className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">
            {t({ fr: "Tout voir", en: "View all" })} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} to="/expertises/$slug" params={{ slug: s.slug }} className="group relative flex min-h-64 flex-col bg-card p-8 transition-colors hover:bg-secondary">
              <div className="flex items-center justify-between text-gold">
                <ServiceIcon icon={s.icon} className="h-7 w-7" />
                <span className="text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-auto pt-10 text-3xl">{t(s.title)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(s.tagline)}</p>
              <ArrowUpRight className="absolute right-8 bottom-8 h-5 w-5 text-gold opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
          <Link to="/contact" className="flex min-h-64 flex-col justify-between bg-primary p-8 text-primary-foreground">
            <span className="text-xs font-semibold uppercase tracking-[0.3em]">{t({ fr: "Projet sur-mesure", en: "Tailored project" })}</span>
            <span className="font-display text-3xl">{t({ fr: "Un besoin spécifique ? Construisons-le ensemble.", en: "A specific need? Let's build it together." })}</span>
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t({ fr: "Notre approche", en: "Our approach" })}</p>
            <h2 className="mt-4 text-4xl md:text-5xl">{t({ fr: "Des engagements tenus, mesurés, contractualisés.", en: "Commitments kept, measured and contracted." })}</h2>
          </div>
          <ol className="space-y-8">
            {[
              [t({ fr: "Comprendre", en: "Understand" }), t({ fr: "Audit de l'existant et cadrage des objectifs métier.", en: "Audit of the existing estate and business goals." })],
              [t({ fr: "Concevoir", en: "Design" }), t({ fr: "Architecture avec nos partenaires équipementiers et éditeurs.", en: "Architecture with our hardware and software partners." })],
              [t({ fr: "Déployer", en: "Deploy" }), t({ fr: "Intégration par des ingénieurs certifiés.", en: "Integration by certified engineers." })],
              [t({ fr: "Exploiter", en: "Operate" }), t({ fr: "Support N1–N3 encadré par une convention de services.", en: "L1–L3 support under a service agreement." })],
            ].map(([a, b], i) => (
              <li key={a} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-b border-border pb-8 last:border-0">
                <span className="font-display text-3xl text-gold">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{a}</h3>
                  <p className="mt-1 text-muted-foreground">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t({ fr: "Ils nous font confiance", en: "Trusted by" })}</p>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {references.slice(0, 8).map((r) => (
            <div key={r.name} className="grid h-24 place-items-center bg-background px-4 text-center font-display text-xl text-muted-foreground">{r.name}</div>
          ))}
        </div>
        <Link to="/references" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">
          {t({ fr: "Toutes nos références", en: "All our clients" })} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="relative overflow-hidden border-t border-border bg-grid">
        <div className="absolute inset-0 bg-glow" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="mx-auto max-w-3xl text-4xl md:text-6xl">{t({ fr: "Prêts à moderniser votre système d'information ?", en: "Ready to modernise your information system?" })}</h2>
          <p className="mt-4 text-muted-foreground">{offices.join(" · ")}</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90">
            {t({ fr: "Démarrer la conversation", en: "Start the conversation" })} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
