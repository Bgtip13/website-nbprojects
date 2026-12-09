"use client";

import { Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { PageHeader, Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/motion/Reveal";

export function ContactContent() {
  const { t } = useLang();
  const c = site.contact;
  const links = [
    { icon: MessageCircle, label: "WhatsApp", value: c.whatsappDisplay, href: waLink(t.wa.general), ext: true },
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}`, ext: false },
    { icon: Instagram, label: "Instagram", value: `@${c.instagram}`, href: `https://instagram.com/${c.instagram}`, ext: true },
    ...(c.linkedin ? [{ icon: Linkedin, label: "LinkedIn", value: "NB Projects", href: c.linkedin, ext: true }] : []),
  ];
  return (
    <>
      <PageHeader eyebrow={t.nav.contact} title={t.contact.title} description={t.contact.desc} />
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal><ContactForm /></Reveal>
          <Reveal stagger className="grid content-start gap-4">
            {links.map(({ icon: I, label, value, href, ext }) => (
              <a key={label} href={href} className="card block" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <h2 className="flex items-center gap-2 text-lg font-semibold"><I className="h-5 w-5 text-accent" />{label}</h2>
                <p className="mt-1 text-sm text-muted">{value}</p>
              </a>
            ))}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
