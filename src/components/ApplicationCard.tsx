"use client";

import Image from "next/image";
import { Eye } from "lucide-react";
import type { Application } from "@/data/applications";
import { useLang } from "@/i18n/LanguageProvider";

export function OnlineBadge({ label }: { label: string }) {
  return (
    <span className="badge inline-flex items-center gap-1.5 border-green-800 bg-green-900/20 text-green-400">
      <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden="true" />
      {label}
    </span>
  );
}

export function ApplicationCard({ app, onOpen }: { app: Application; onOpen: (app: Application) => void }) {
  const { t, l } = useLang();
  return (
    <article className="card group relative flex flex-col gap-4 hover:shadow-[0_20px_50px_-25px_rgba(37,99,235,0.6)]">
      <div className="flex items-center gap-4">
        <Image src={app.logo} alt={`Logo ${app.name}`} width={56} height={56} className="rounded-[14px] transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110" />
        <div>
          <h3 className="text-lg font-semibold leading-tight">{app.name}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <OnlineBadge label={t.apps.online} />
            <span className="text-xs text-muted">{l(app.category)}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted">{l(app.description)}</p>
      {/* Tombol menutupi seluruh kartu (after:inset-0) agar kartu bisa diklik di mana saja. */}
      <button type="button" onClick={() => onOpen(app)} aria-haspopup="dialog"
        className="btn btn-primary mt-auto self-start after:absolute after:inset-0 after:rounded-2xl after:content-['']">
        <Eye className="h-4 w-4 transition-transform duration-300 group-hover:scale-125" /> {t.apps.preview}
      </button>
    </article>
  );
}
