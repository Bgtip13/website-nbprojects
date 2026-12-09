"use client";

import { useLang } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

const options: { value: Lang; label: string; full: string }[] = [
  { value: "id", label: "ID", full: "Bahasa Indonesia" },
  { value: "en", label: "EN", full: "English" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  const idx = options.findIndex((o) => o.value === lang);
  return (
    <div role="group" aria-label={t.lang.label} className={cn("relative inline-grid grid-cols-2 rounded-xl border border-line bg-surface p-1", className)}>
      <span aria-hidden="true" className="tab-pill" style={{ width: "calc(50% - 4px)", transform: `translateX(${idx * 100}%)` }} />
      {options.map((o) => (
        <button key={o.value} type="button" onClick={() => setLang(o.value)} aria-pressed={lang === o.value} title={o.full}
          className={cn("relative z-10 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors duration-300", lang === o.value ? "text-white" : "text-muted hover:text-ink")}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
