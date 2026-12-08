import Image from "next/image";
import type { Project } from "@/data/portfolio";

export function PortfolioCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <Image src={project.thumbnail} alt="" width={48} height={48} className="mb-4 rounded-xl" />
      <div className="flex flex-wrap items-center gap-2">
        <span className="badge border-blue-900 bg-blue-950/50 text-accent">{project.isSample ? "Contoh" : project.status}</span>
        <span className="text-xs text-muted">{project.category}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold">{project.name}</h3>
      <p className="mt-1 text-sm text-muted">{project.description}</p>
      <p className="mt-3 text-xs text-accent">{project.technologies.join(" · ")}</p>
    </article>
  );
}
