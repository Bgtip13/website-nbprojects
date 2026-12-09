"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Layers, Workflow, Briefcase, Rocket } from "lucide-react";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

const icons = [Layers, Workflow, Briefcase, Rocket];

export function Hero() {
  const { t } = useLang();
  return (
    <section className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="hero-in">
        <p className="eyebrow">{site.name}</p>
        <h1 className="h1">
          {t.hero.titleA} <span className="grad-text">{t.hero.titleB}</span>
        </h1>
        <p className="lead mt-5 max-w-xl">{t.hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/applications" className="btn btn-primary">{t.hero.explore} <ArrowRight className="h-4 w-4" /></Link>
          <a href={waLink(t.wa.app)} target="_blank" rel="noopener noreferrer" className="btn"><MessageCircle className="h-4 w-4" /> {t.hero.discuss}</a>
        </div>
      </div>
      <div aria-hidden="true" className="float-slow"><div className="hero-panel rounded-3xl border border-line bg-card p-5 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.5)]">
        <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-accent/50" /><span className="h-2 w-2 rounded-full bg-accent/25" /></div>
        {t.hero.items.map((label, i) => {
          const I = icons[i];
          return <div key={label} className="mt-3 flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-sm"><I className="h-5 w-5 text-accent" />{label}</div>;
        })}
      </div></div>
    </section>
  );
}
