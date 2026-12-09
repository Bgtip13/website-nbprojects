"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

export function WhatsAppButton() {
  const { t } = useLang();
  return (
    <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" aria-label={t.wa.aria}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-105">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
