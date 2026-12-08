import { Check, MessageCircle } from "lucide-react";
import type { Service } from "@/data/services";
import { waLink, waMessages } from "@/lib/whatsapp";

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const Icon = service.icon;
  return (
    <article className="card flex flex-col">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-accent"><Icon className="h-5 w-5" /></div>
      <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
      <p className="text-sm text-muted">{service.description}</p>
      {!compact && (
        <ul className="my-4 space-y-1.5 text-sm text-muted">
          {service.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{b}</li>
          ))}
        </ul>
      )}
      <a href={waLink(waMessages.service(service.title))} target="_blank" rel="noopener noreferrer" className="btn mt-auto self-start"><MessageCircle className="h-4 w-4" /> Konsultasi</a>
    </article>
  );
}
