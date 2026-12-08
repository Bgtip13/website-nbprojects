import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/Section";
import { PortfolioCard } from "@/components/PortfolioCard";
import { ConsultationCTA } from "@/components/ConsultationCTA";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio proyek NB Projects.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  const hasSample = projects.some((p) => p.isSample);
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Portfolio" description="Gambaran proyek yang dikerjakan NB Projects." />
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <PortfolioCard key={p.name} project={p} />)}</div>
        {hasSample && <p className="mt-6 rounded-xl border border-dashed border-line p-3 text-xs text-muted">Item bertanda &ldquo;Contoh&rdquo; adalah placeholder, bukan proyek klien. Edit di src/data/portfolio.ts.</p>}
      </Section>
      <ConsultationCTA />
    </>
  );
}
