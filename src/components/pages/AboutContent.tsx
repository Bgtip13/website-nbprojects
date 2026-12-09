"use client";

import { PageHeader, Section } from "@/components/Section";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";

export function AboutContent() {
  const { t } = useLang();
  return (
    <>
      <PageHeader eyebrow={t.nav.about} title={t.about.title} description={t.about.desc} />
      <Section>
        <Reveal stagger className="grid gap-4 md:grid-cols-2">
          {t.about.blocks.map((b) => (<div key={b.title} className="card"><h2 className="mb-2 text-lg font-semibold">{b.title}</h2><p className="text-sm text-muted">{b.text}</p></div>))}
        </Reveal>
      </Section>
      <ConsultationCTA />
    </>
  );
}
