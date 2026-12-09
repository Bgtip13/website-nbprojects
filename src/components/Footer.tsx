"use client";

import Link from "next/link";
import { Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLang();
  const c = site.contact;
  return (
    <footer className="mt-10 border-t border-line py-12 text-sm text-muted">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs">{t.tagline}</p>
        </div>
        <nav aria-label={t.footer.nav} className="grid grid-cols-2 gap-2">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink">{t.nav[l.key]}</Link>
          ))}
        </nav>
        <ul className="space-y-2">
          <li><a className="inline-flex items-center gap-2 hover:text-ink" href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />{c.whatsappDisplay}</a></li>
          <li><a className="inline-flex items-center gap-2 hover:text-ink" href={`mailto:${c.email}`}><Mail className="h-4 w-4" />{c.email}</a></li>
          <li><a className="inline-flex items-center gap-2 hover:text-ink" href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4" />@{c.instagram}</a></li>
          {c.linkedin && <li><a className="inline-flex items-center gap-2 hover:text-ink" href={c.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" />LinkedIn</a></li>}
          {site.address && <li>{site.address}</li>}
        </ul>
      </div>
      <p className="container-x mt-10 text-xs">© {new Date().getFullYear()} {site.name}. {site.domain}</p>
    </footer>
  );
}
