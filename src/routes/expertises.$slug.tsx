import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/expertises/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const s = services.find((x) => x.slug === loaderData?.slug);
    const title = s ? `${s.title.fr} — ITGStore Consulting` : "Expertise — ITGStore Consulting";
    const desc = s ? s.intro.fr : "Expertise ITGStore Consulting";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(s ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: NotFound,
  errorComponent: NotFound,
});

function NotFound() {
  const { t } = usePrefs();
  return (
    <div className="mx-auto max-w-7xl px-6 py-32 text-center">
      <h1 className="text-5xl">{t({ fr: "Expertise introuvable", en: "Expertise not found" })}</h1>
      <Link to="/expertises" className="mt-6 inline-block text-gold hover:underline">{t({ fr: "Voir toutes les expertises", en: "See all expertise" })}</Link>
    </div>
  );
}

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const { t } = usePrefs();
  const idx = services.findIndex((s) => s.slug === slug);
  const s = services[idx]!;
  const next = services[(idx + 1) % services.length]!;
  return (
    <>
      <PageHero eyebrow={t(s.tagline)} title={t(s.title)}>{t(s.intro)}</PageHero>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-14">
          {s.sections.map((sec) => (
            <div key={sec.title.fr}>
              <h2 className="text-3xl md:text-4xl">{t(sec.title)}</h2>
              <ul className="mt-6 grid gap-3">
                {sec.points.map((p) => (
                  <li key={p.fr} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-lg border border-border bg-card p-5">
                    <Check className="mt-0.5 h-5 w-5 text-gold" />
                    <span>{t(p)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{t({ fr: "Technologies", en: "Technologies" })}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.tags.map((tag) => <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs">{tag}</span>)}
            </div>
          </div>
          <div className="rounded-xl bg-primary p-6 text-primary-foreground">
            <p className="font-display text-2xl">{t({ fr: "Discutons de votre projet.", en: "Let's discuss your project." })}</p>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">{t({ fr: "Nous contacter", en: "Contact us" })} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </aside>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-10">
          <Link to="/expertises" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> {t({ fr: "Toutes les expertises", en: "All expertise" })}</Link>
          <Link to="/expertises/$slug" params={{ slug: next.slug }} className="inline-flex items-center gap-2 font-display text-2xl hover:text-gold">{t(next.title)} <ArrowRight className="h-5 w-5" /></Link>
        </div>
      </section>
    </>
  );
}
