import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const Route = createFileRoute("/expertises/")({
  head: () => ({ meta: [ { title: "Expertises — ITGStore Consulting" }, { name: "description", content: "Externalisation, monétique, cloud, infrastructures, données, sécurité, support et formation." }, { property: "og:title", content: "Expertises — ITGStore Consulting" }, { property: "og:description", content: "Externalisation, monétique, cloud, infrastructures, données, sécurité, support et formation." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Expertises,
});

function Expertises() {
  const { t } = usePrefs();
  return (
    <>
      <PageHero eyebrow={t({ fr: "Expertises", en: "Expertise" })} title={t({ fr: "Tous les métiers stratégiques de l'IT.", en: "Every strategic IT discipline." })}>
        {t({ fr: "De la monétique au cloud, nous couvrons l'ensemble de la chaîne de valeur de vos infrastructures et datacenters.", en: "From payments to cloud, we cover the full value chain of your infrastructure and datacenters." })}
      </PageHero>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <Link key={s.slug} to="/expertises/$slug" params={{ slug: s.slug }} className="group grid gap-6 py-10 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center">
              <span className="font-display text-3xl text-gold">0{i + 1}</span>
              <div className="flex items-center gap-4">
                <ServiceIcon icon={s.icon} className="h-6 w-6 shrink-0 text-gold" />
                <h2 className="text-3xl md:text-4xl">{t(s.title)}</h2>
              </div>
              <p className="text-muted-foreground">{t(s.intro)}</p>
              <ArrowRight className="h-6 w-6 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
