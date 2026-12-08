import Link from "next/link";
import { ArrowRight, Users, Zap, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ApplicationCard } from "@/components/ApplicationCard";
import { PortfolioCard } from "@/components/PortfolioCard";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { services, processSteps } from "@/data/services";
import { applications } from "@/data/applications";
import { projects } from "@/data/portfolio";
import { site } from "@/data/site";

const why = [
  { icon: Users, title: "Teknologi + Strategi", text: "Solusi dirancang dari pemahaman proses bisnis, bukan sekadar kode." },
  { icon: Zap, title: "Tepat Guna", text: "Fokus pada fitur yang benar-benar dibutuhkan, tanpa kompleksitas berlebih." },
  { icon: ShieldCheck, title: "Mudah Dikembangkan", text: "Arsitektur sederhana dan rapi agar siap tumbuh bersama bisnis Anda." },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section eyebrow="Introduction" title="Partner teknologi dan konsultasi bisnis Anda">
        <p className="lead max-w-3xl">
          NB Projects bergerak di bidang custom software development dan business consulting untuk UMKM, perusahaan berkembang, organisasi, dan individu. {site.tagline}
        </p>
      </Section>
      <Section eyebrow="Our Services" title="Layanan utama">
        <div className="grid gap-4 md:grid-cols-3">{services.slice(0, 3).map((s) => <ServiceCard key={s.title} service={s} compact />)}</div>
        <Link href="/services" className="btn mt-6">Semua layanan <ArrowRight className="h-4 w-4" /></Link>
      </Section>
      <Section eyebrow="Featured Applications" title="Aplikasi NB Projects">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{applications.map((a) => <ApplicationCard key={a.name} app={a} />)}</div>
        <Link href="/applications" className="btn mt-6">Application Center <ArrowRight className="h-4 w-4" /></Link>
      </Section>
      <Section eyebrow="Why Choose NB Projects" title="Mengapa NB Projects">
        <div className="grid gap-4 md:grid-cols-3">
          {why.map(({ icon: I, title, text }) => (
            <div key={title} className="card"><div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-accent"><I className="h-5 w-5" /></div><h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="text-sm text-muted">{text}</p></div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Our Working Process" title="Tahapan kerja">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} className="card"><span className="mb-2 block text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span><h3 className="mb-1 text-lg font-semibold">{s.title}</h3><p className="text-sm text-muted">{s.text}</p></li>
          ))}
        </ol>
      </Section>
      <Section eyebrow="Portfolio Preview" title="Proyek" intro="Item berikut adalah contoh format, bukan proyek klien.">
        <div className="grid gap-4 md:grid-cols-3">{projects.slice(0, 3).map((p) => <PortfolioCard key={p.name} project={p} />)}</div>
        <Link href="/portfolio" className="btn mt-6">Lihat portfolio <ArrowRight className="h-4 w-4" /></Link>
      </Section>
      <ConsultationCTA />
    </>
  );
}
