import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Application, AppStatus } from "@/data/applications";

const status: Record<AppStatus, { label: string; cls: string; button: string }> = {
  active: { label: "Active", cls: "border-green-800 bg-green-900/20 text-green-400", button: "Open Application" },
  development: { label: "Development", cls: "border-amber-800 bg-amber-900/20 text-amber-400", button: "Dalam Pengembangan" },
  "coming-soon": { label: "Coming Soon", cls: "border-line text-muted", button: "Segera Hadir" },
};

export function ApplicationCard({ app }: { app: Application }) {
  const s = status[app.status];
  return (
    <article className="card flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Image src={app.logo} alt={`Logo ${app.name}`} width={48} height={48} className="rounded-xl border border-line bg-surface" />
        <div>
          <h3 className="text-lg font-semibold leading-tight">{app.name}</h3>
          <span className={`badge mt-1 ${s.cls}`}>{s.label}</span>
        </div>
      </div>
      <p className="text-sm text-muted">{app.description}</p>
      <p className="text-xs text-muted/80">{app.category}</p>
      {app.status === "active" ? (
        <a href={app.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-auto self-start">{s.button} <ArrowUpRight className="h-4 w-4" /></a>
      ) : (
        <button type="button" disabled aria-disabled="true" className="btn mt-auto self-start disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:border-line">{s.button}</button>
      )}
    </article>
  );
}
