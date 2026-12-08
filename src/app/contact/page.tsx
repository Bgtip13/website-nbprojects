import type { Metadata } from "next";
import { Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { PageHeader, Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hubungi NB Projects untuk konsultasi aplikasi custom dan bisnis via WhatsApp, email, atau Instagram.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = site.contact;
  const links = [
    { icon: MessageCircle, label: "WhatsApp", value: c.whatsappDisplay, href: waLink(), ext: true },
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}`, ext: false },
    { icon: Instagram, label: "Instagram", value: `@${c.instagram}`, href: `https://instagram.com/${c.instagram}`, ext: true },
    ...(c.linkedin ? [{ icon: Linkedin, label: "LinkedIn", value: "NB Projects", href: c.linkedin, ext: true }] : []),
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title="Hubungi & Konsultasi" description="Ceritakan kebutuhan Anda. Formulir akan membuka WhatsApp dengan pesan otomatis." />
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <ContactForm />
          <div className="grid content-start gap-4">
            {links.map(({ icon: I, label, value, href, ext }) => (
              <a key={label} href={href} className="card block" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <h2 className="flex items-center gap-2 text-lg font-semibold"><I className="h-5 w-5 text-accent" />{label}</h2>
                <p className="mt-1 text-sm text-muted">{value}</p>
              </a>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
