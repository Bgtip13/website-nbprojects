"use client";

import { PageHeader, Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";

export function ServicesContent() {
  const { t } = useLang();
  return (
    <>
      <PageHeader eyebrow={t.nav.services} title={t.services.pageTitle} description={t.services.pageDesc} />
      <Section>
        <Reveal stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s.title.id} service={s} />)}</Reveal>
      </Section>
      <ConsultationCTA />
    </>
  );
}
