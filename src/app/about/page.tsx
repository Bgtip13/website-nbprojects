import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Section";
import { ConsultationCTA } from "@/components/ConsultationCTA";

export const metadata: Metadata = {
  title: "About",
  description: "Profil NB Projects: partner teknologi dan konsultasi bisnis untuk UMKM dan perusahaan.",
  alternates: { canonical: "/about" },
};

const blocks = [
  { title: "Visi", text: "Menjadi partner teknologi dan konsultasi bisnis yang membantu bisnis tumbuh melalui solusi digital yang tepat." },
  { title: "Misi", text: "Membangun aplikasi custom yang relevan, mendampingi digitalisasi, dan mengoptimalkan proses bisnis pelanggan." },
  { title: "Nilai Perusahaan", text: "Profesional, transparan, tepat guna, dan berorientasi pada hasil nyata bagi pelanggan." },
  { title: "Pendekatan Kerja", text: "Dimulai dari konsultasi dan analisis, lalu perencanaan, pengembangan, implementasi, dan dukungan berkelanjutan." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="Tentang NB Projects" description="NB Projects adalah partner teknologi dan konsultasi bisnis yang membantu pelanggan menyelesaikan permasalahan bisnis melalui teknologi dan strategi yang tepat." />
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {blocks.map((b) => (<div key={b.title} className="card"><h2 className="mb-2 text-lg font-semibold">{b.title}</h2><p className="text-sm text-muted">{b.text}</p></div>))}
        </div>
      </Section>
      <ConsultationCTA />
    </>
  );
}
