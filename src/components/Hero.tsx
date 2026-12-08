import Link from "next/link";
import { ArrowRight, MessageCircle, Layers, Workflow, Briefcase, Rocket } from "lucide-react";
import { site } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";

const items = [
  { icon: Layers, label: "Custom Software" },
  { icon: Workflow, label: "Process Optimization" },
  { icon: Briefcase, label: "Business Consulting" },
  { icon: Rocket, label: "Digital Transformation" },
];

export function Hero() {
  return (
    <section className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <p className="eyebrow">{site.name}</p>
        <h1 className="h1">
          Building Better Businesses Through <span className="grad-text">Technology &amp; Strategy.</span>
        </h1>
        <p className="lead mt-5 max-w-xl">
          NB Projects membantu bisnis berkembang melalui solusi aplikasi custom, transformasi digital, dan konsultasi bisnis yang tepat guna.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/applications" className="btn btn-primary">Explore Applications <ArrowRight className="h-4 w-4" /></Link>
          <a href={waLink(waMessages.app)} target="_blank" rel="noopener noreferrer" className="btn"><MessageCircle className="h-4 w-4" /> Discuss Your Project</a>
        </div>
      </div>
      <div aria-hidden="true" className="rounded-3xl border border-line bg-card p-5 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.5)]">
        <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /><span className="h-2 w-2 rounded-full bg-accent/50" /><span className="h-2 w-2 rounded-full bg-accent/25" /></div>
        {items.map(({ icon: I, label }) => (
          <div key={label} className="mt-3 flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-sm"><I className="h-5 w-5 text-accent" />{label}</div>
        ))}
      </div>
    </section>
  );
}
