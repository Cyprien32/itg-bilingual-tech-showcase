import { createFileRoute } from "@tanstack/react-router";
import { references } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/references")({
  head: () => ({ meta: [ { title: "Références — ITGStore Consulting" }, { name: "description", content: "Banques, opérateurs, industriels et institutions qui nous font confiance." }, { property: "og:title", content: "Références — ITGStore Consulting" }, { property: "og:description", content: "Banques, opérateurs, industriels et institutions qui nous font confiance." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Refs,
});

function Refs() {
  const { t } = usePrefs();
  return (
    <>
      <PageHero eyebrow={t({ fr: "Références", en: "Clients" })} title={t({ fr: "Ils nous confient leurs systèmes critiques.", en: "They trust us with their critical systems." })} />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {references.map((r) => (
            <div key={r.name} className="bg-card p-8">
              <h2 className="text-2xl">{r.name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{t(r.project)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
