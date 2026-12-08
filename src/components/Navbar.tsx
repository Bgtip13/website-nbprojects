"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={cn("text-sm transition-colors hover:text-ink", active(l.href) ? "text-ink" : "text-muted")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden lg:inline-flex">
          Consultation
        </a>
        <button type="button" className="p-2 lg:hidden" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Navigasi mobile" className="container-x flex flex-col gap-1 border-t border-line pb-5 pt-3 lg:hidden">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined}
              className={cn("rounded-lg px-2 py-2.5", active(l.href) ? "text-ink" : "text-muted")}>
              {l.label}
            </Link>
          ))}
          <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-2">
            <MessageCircle className="h-4 w-4" /> Consultation
          </a>
        </nav>
      )}
    </header>
  );
}
