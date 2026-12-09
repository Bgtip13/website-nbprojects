"use client";

import { useLang } from "@/i18n/LanguageProvider";

export function SkipLink() {
  const { t } = useLang();
  return <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2">{t.skip}</a>;
}
