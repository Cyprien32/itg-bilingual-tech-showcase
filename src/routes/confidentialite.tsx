import { createFileRoute } from "@tanstack/react-router";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({ meta: [ { title: "Confidentialité — ITGStore Consulting" }, { name: "description", content: "Politique de confidentialité des données d'ITGStore." }, { property: "og:title", content: "Confidentialité — ITGStore Consulting" }, { property: "og:description", content: "Politique de confidentialité des données d'ITGStore." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Privacy,
});

function Privacy() {
  const { t } = usePrefs();
  const items = [
    [t({ fr: "Introduction", en: "Introduction" }), t({ fr: "La confidentialité des visiteurs de notre site est très importante à nos yeux et nous nous engageons à la protéger.", en: "The privacy of our visitors matters greatly to us and we are committed to protecting it." })],
    [t({ fr: "Données collectées", en: "Data collected" }), t({ fr: "Informations techniques (adresse IP, navigateur), données de navigation et informations que vous nous transmettez, par exemple via le formulaire de contact.", en: "Technical information (IP address, browser), browsing data and information you send us, for example through the contact form." })],
    [t({ fr: "Utilisation", en: "Use" }), t({ fr: "Ces données servent uniquement à répondre à vos demandes et à améliorer notre site. Elles ne sont jamais vendues.", en: "This data is used only to answer your requests and improve our site. It is never sold." })],
    [t({ fr: "Vos droits", en: "Your rights" }), t({ fr: "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en nous écrivant.", en: "You may request access to, correction or deletion of your data by writing to us." })],
  ];
  return (
    <>
      <PageHero eyebrow={t({ fr: "Mentions", en: "Legal" })} title={t({ fr: "Politique de confidentialité", en: "Privacy policy" })} />
      <section className="mx-auto max-w-3xl space-y-10 px-6 py-20">
        {items.map(([h, p]) => <div key={h}><h2 className="text-3xl">{h}</h2><p className="mt-3 text-muted-foreground">{p}</p></div>)}
      </section>
    </>
  );
}
