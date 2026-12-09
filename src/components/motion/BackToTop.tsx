"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

export function BackToTop() {
  const { t } = useLang();
  const [shown, setShown] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setShown(scrollY > 600);
        setProgress(max > 0 ? scrollY / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const C = 2 * Math.PI * 22;
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={t.backToTop}
      tabIndex={shown ? 0 : -1} className={`to-top fixed bottom-[5.25rem] right-[1.5rem] z-40 grid h-12 w-12 place-items-center rounded-full border border-line bg-card/90 text-ink shadow-xl backdrop-blur hover:border-accent ${shown ? "is-shown" : ""}`}>
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} strokeLinecap="round" />
      </svg>
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
