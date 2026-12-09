"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Application } from "@/data/applications";
import { ApplicationGrid } from "./ApplicationGrid";
import { useLang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const ALL = "__all__";

export function ApplicationCatalog({ apps }: { apps: Application[] }) {
  const { t, l } = useLang();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(ALL);
  // Kategori dikunci memakai teks bahasa Indonesia agar filter tetap aktif saat bahasa diganti.
  const cats = Array.from(new Map(apps.map((a) => [a.category.id, a.category])).values());
  const query = q.toLowerCase();
  const list = apps.filter((a) => (cat === ALL || a.category.id === cat) && `${a.name} ${l(a.description)} ${l(a.category)}`.toLowerCase().includes(query));

  const chip = (active: boolean) => cn("rounded-full border px-4 py-1.5 text-sm transition", active ? "border-brand bg-brand text-white" : "border-line text-muted hover:text-ink");

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="app-search" className="sr-only">{t.apps.searchLabel}</label>
        <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted" />
        <input id="app-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.apps.search} className="input pl-10" />
      </div>
      <div className="my-6 flex flex-wrap gap-2" role="group" aria-label={t.apps.filter}>
        <button type="button" aria-pressed={cat === ALL} onClick={() => setCat(ALL)} className={chip(cat === ALL)}>{t.apps.all}</button>
        {cats.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={chip(cat === c.id)}>{l(c)}</button>
        ))}
      </div>
      {list.length ? <ApplicationGrid apps={list} /> : <p className="text-muted">{t.apps.empty}</p>}
    </div>
  );
}
