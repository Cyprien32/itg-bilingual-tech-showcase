import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { contactEmail, offices } from "@/lib/content";
import { usePrefs } from "@/lib/prefs";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [ { title: "Contact — ITGStore Consulting" }, { name: "description", content: "Parlez de votre projet IT avec nos experts." }, { property: "og:title", content: "Contact — ITGStore Consulting" }, { property: "og:description", content: "Parlez de votre projet IT avec nos experts." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Contact,
});

function Contact() {
  const { t } = usePrefs();
  const [f, setF] = useState({ name: "", company: "", email: "", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(f.message + "\n\n" + f.name + " — " + f.company + " — " + f.email);
    window.location.href = "mailto:" + contactEmail + "?subject=" + encodeURIComponent("Contact — " + f.company) + "&body=" + body;
  };
  const field = "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-hidden focus:border-ring";
  return (
    <>
      <PageHero eyebrow="Contact" title={t({ fr: "Parlons de votre projet.", en: "Let's talk about your project." })} />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm">{t({ fr: "Nom", en: "Name" })}<input required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
          <label className="text-sm">{t({ fr: "Entreprise", en: "Company" })}<input className={field} value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} /></label>
          <label className="text-sm sm:col-span-2">Email<input required type="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
          <label className="text-sm sm:col-span-2">Message<textarea required rows={6} className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
          <button className="w-fit rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">{t({ fr: "Envoyer", en: "Send" })}</button>
        </form>
        <aside className="space-y-6">
          <a href={"mailto:" + contactEmail} className="block font-display text-2xl text-gold">{contactEmail}</a>
          <p className="text-muted-foreground">{offices.join(" · ")}</p>
        </aside>
      </section>
    </>
  );
}
