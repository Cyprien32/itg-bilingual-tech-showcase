import { createFileRoute } from "@tanstack/react-router";
import { offices } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [ { title: "À propos — ITGStore Consulting" }, { name: "description", content: "Société de services, d'intégration et d'infrastructures IT basée au Cameroun." }, { property: "og:title", content: "À propos — ITGStore Consulting" }, { property: "og:description", content: "Société de services, d'intégration et d'infrastructures IT basée au Cameroun." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: About,
});

function About() {
  const { t } = usePrefs();
  return (
    <>
      <PageHero eyebrow={t({ fr: "Qui sommes-nous", en: "Who we are" })} title={t({ fr: "Une société d'ingénieurs au service de vos infrastructures.", en: "An engineering firm serving your infrastructure." })}>
        {t({ fr: "ITGStore est une société de services, d'intégration de services et d'infrastructures IT, basée au Cameroun.", en: "ITGStore is an IT services, service integration and infrastructure company based in Cameroon." })}
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2">
        <p className="text-lg text-muted-foreground">{t({ fr: "Nous opérons sur le marché camerounais, dans la sous-région (Tchad, RCA, Congo, Niger…) et en Outsourcing / Nearsourcing. Nous nous appuyons sur une équipe d'ingénieurs experts, une forte synergie avec nos partenaires équipementiers, éditeurs et intégrateurs, et une expérience éprouvée sur des projets sensibles.", en: "We operate in Cameroon, across the sub-region (Chad, CAR, Congo, Niger…) and in outsourcing / nearsourcing. We rely on expert engineers, strong synergy with hardware vendors, publishers and integrators, and proven experience on sensitive projects." })}</p>
        <ul className="space-y-4">
          {[t({ fr: "L'atteinte des objectifs", en: "Meeting objectives" }), t({ fr: "L'atteinte des résultats", en: "Delivering results" }), t({ fr: "Optimisation de la performance et réduction des coûts", en: "Performance optimisation and cost reduction" })].map((v) => (
            <li key={v} className="rounded-lg border border-border bg-card p-5 font-display text-2xl">{v}</li>
          ))}
        </ul>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 py-20 md:grid-cols-4">
          {offices.map((o) => <div key={o} className="p-6"><p className="font-display text-4xl text-gold">{o}</p></div>)}
        </div>
      </section>
    </>
  );
}
