import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Layanan NB Projects: custom application development, business management systems, konsultasi bisnis, dan transformasi digital.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Layanan NB Projects" description="Dari aplikasi custom hingga konsultasi bisnis, kami bantu sesuai tahap perkembangan bisnis Anda." />
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s.title} service={s} />)}</div>
      </Section>
      <ConsultationCTA />
    </>
  );
}
