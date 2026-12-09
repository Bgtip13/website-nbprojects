"use client";

import { PageHeader, Section } from "@/components/Section";
import { ApplicationCatalog } from "@/components/ApplicationCatalog";
import { applications } from "@/data/applications";
import { useLang } from "@/i18n/LanguageProvider";

export function ApplicationsContent() {
  const { t } = useLang();
  return (
    <>
      <PageHeader eyebrow={t.nav.applications} title={t.apps.pageTitle} description={t.apps.pageDesc} />
      <Section><ApplicationCatalog apps={applications} /></Section>
    </>
  );
}
