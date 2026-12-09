"use client";

import { PageHeader, Section } from "@/components/Section";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { useLang } from "@/i18n/LanguageProvider";

export function AboutContent() {
  const { t } = useLang();
  return (
    <>
      <PageHeader eyebrow={t.nav.about} title={t.about.title} description={t.about.desc} />
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {t.about.blocks.map((b) => (<div key={b.title} className="card"><h2 className="mb-2 text-lg font-semibold">{b.title}</h2><p className="text-sm text-muted">{b.text}</p></div>))}
        </div>
      </Section>
      <ConsultationCTA />
    </>
  );
}
