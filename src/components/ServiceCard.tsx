"use client";

import { Check, MessageCircle } from "lucide-react";
import type { Service } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const { t, l } = useLang();
  const Icon = service.icon;
  const title = l(service.title);
  return (
    <article className="card group flex flex-col">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-accent transition duration-500 group-hover:rotate-[8deg] group-hover:scale-110 group-hover:bg-brand group-hover:text-white"><Icon className="h-5 w-5" /></div>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted">{l(service.description)}</p>
      {!compact && (
        <ul className="my-4 space-y-1.5 text-sm text-muted">
          {service.benefits.map((b) => (
            <li key={b.id} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{l(b)}</li>
          ))}
        </ul>
      )}
      <a href={waLink(t.wa.service(title))} target="_blank" rel="noopener noreferrer" className="btn mt-auto self-start"><MessageCircle className="h-4 w-4" /> {t.services.consult}</a>
    </article>
  );
}
