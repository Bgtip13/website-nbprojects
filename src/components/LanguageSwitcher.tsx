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
  return (
    <div role="group" aria-label={t.lang.label} className={cn("inline-flex rounded-xl border border-line bg-surface p-1", className)}>
      {options.map((o) => (
        <button key={o.value} type="button" onClick={() => setLang(o.value)} aria-pressed={lang === o.value} title={o.full}
          className={cn("rounded-lg px-2.5 py-1 text-xs font-semibold transition", lang === o.value ? "bg-brand text-white" : "text-muted hover:text-ink")}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
