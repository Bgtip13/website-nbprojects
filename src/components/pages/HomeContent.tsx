"use client";

import Link from "next/link";
import { ArrowRight, Users, Zap, ShieldCheck, Wrench } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ApplicationGrid } from "@/components/ApplicationGrid";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { services } from "@/data/services";
import { applications } from "@/data/applications";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";

const whyIcons = [Users, Zap, ShieldCheck, Wrench];

export function HomeContent() {
  const { t } = useLang();
  const h = t.home;
  return (
    <>
      <Hero />
      <Section eyebrow={h.introEyebrow} title={h.introTitle}>
        <Reveal><p className="lead max-w-3xl">{h.introText} {t.tagline}</p></Reveal>
      </Section>
      <Section eyebrow={h.appsEyebrow} title={h.appsTitle} intro={h.appsIntro}>
        <ApplicationGrid apps={applications} />
        <Link href="/applications" className="btn mt-6">{h.appCenter} <ArrowRight className="h-4 w-4" /></Link>
      </Section>
      <Section eyebrow={h.servicesEyebrow} title={h.servicesTitle}>
        <Reveal stagger className="grid gap-4 md:grid-cols-3">{services.slice(0, 3).map((s) => <ServiceCard key={s.title.id} service={s} compact />)}</Reveal>
        <Link href="/services" className="btn mt-6">{h.allServices} <ArrowRight className="h-4 w-4" /></Link>
      </Section>
      <Section eyebrow={h.whyEyebrow} title={h.whyTitle}>
        <Reveal stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map(({ title, text }, i) => {
            const I = whyIcons[i];
            return (
              <div key={title} className="card group">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-accent transition duration-500 group-hover:rotate-[8deg] group-hover:scale-110 group-hover:bg-brand group-hover:text-white"><I className="h-5 w-5" /></div>
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
            );
          })}
        </Reveal>
        <p className="mt-4 text-xs text-muted">{h.whyNote}</p>
      </Section>
      <Section eyebrow={h.processEyebrow} title={h.processTitle}>
        <Reveal as="ol" stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.process.map((s, i) => (
            <li key={s.title} className="card"><span className="mb-2 block text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span><h3 className="mb-1 text-lg font-semibold">{s.title}</h3><p className="text-sm text-muted">{s.text}</p></li>
          ))}
        </Reveal>
      </Section>
      <ConsultationCTA />
    </>
  );
}
