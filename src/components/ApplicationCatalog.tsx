"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Application } from "@/data/applications";
import { ApplicationCard } from "./ApplicationCard";
import { cn } from "@/lib/utils";

export function ApplicationCatalog({ apps }: { apps: Application[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const cats = useMemo(() => ["Semua", ...Array.from(new Set(apps.map((a) => a.category)))], [apps]);
  const list = apps.filter((a) => (cat === "Semua" || a.category === cat) && `${a.name} ${a.description}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="app-search" className="sr-only">Cari aplikasi</label>
        <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted" />
        <input id="app-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari aplikasi..." className="input pl-10" />
      </div>
      <div className="my-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={cn("rounded-full border px-4 py-1.5 text-sm transition", cat === c ? "border-brand bg-brand text-white" : "border-line text-muted hover:text-ink")}>
            {c}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ApplicationCard key={a.name} app={a} />)}</div>
      ) : (
        <p className="text-muted">Aplikasi tidak ditemukan.</p>
      )}
    </div>
  );
}
