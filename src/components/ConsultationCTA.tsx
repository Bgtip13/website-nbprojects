"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "./motion/Reveal";

export function ConsultationCTA() {
  const { t } = useLang();
  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand/25 to-card p-8 text-center sm:p-14">
          <h2 className="h2">{t.cta.title}</h2>
          <p className="lead mx-auto mt-3 max-w-xl">{t.cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-4 w-4" /> {t.cta.wa}</a>
            <Link href="/contact" className="btn">{t.cta.form}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
