import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Section";
import { ApplicationCatalog } from "@/components/ApplicationCatalog";
import { applications } from "@/data/applications";

export const metadata: Metadata = {
  title: "Applications",
  description: "Application Center NB Projects: koleksi aplikasi bisnis buatan NB Projects.",
  alternates: { canonical: "/applications" },
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader eyebrow="Applications" title="Application Center" description="Koleksi aplikasi buatan NB Projects. Pilih aplikasi untuk membukanya." />
      <Section><ApplicationCatalog apps={applications} /></Section>
    </>
  );
}
