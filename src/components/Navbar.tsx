"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { navLinks } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500", scrolled || open ? "border-line bg-bg/85 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]" : "border-transparent bg-bg/0")}>
      <div className={cn("container-x flex items-center justify-between gap-4 transition-[height] duration-500", scrolled ? "h-14" : "h-16")}>
        <Logo />
        <nav aria-label={t.nav.main} className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={cn("nav-link text-sm transition-colors hover:text-ink", active(l.href) ? "text-ink" : "text-muted")}>
              {t.nav[l.key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden lg:inline-flex">
            {t.nav.consultation}
          </a>
          <button type="button" className="p-2 lg:hidden" aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span className="relative block h-6 w-6"><Menu className={cn("absolute inset-0 h-6 w-6 transition duration-300", open ? "rotate-90 scale-50 opacity-0" : "")} /><X className={cn("absolute inset-0 h-6 w-6 transition duration-300", open ? "" : "-rotate-90 scale-50 opacity-0")} /></span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t.nav.mobile} className="mobile-menu container-x flex flex-col gap-1 border-t border-line pb-5 pt-3 lg:hidden">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined}
              className={cn("rounded-lg px-2 py-2.5", active(l.href) ? "text-ink" : "text-muted")}>
              {t.nav[l.key]}
            </Link>
          ))}
          <a href={waLink(t.wa.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-2">
            <MessageCircle className="h-4 w-4" /> {t.nav.consultation}
          </a>
        </nav>
      )}
    </header>
  );
}
