"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Monitor, Smartphone, X, MessageCircle } from "lucide-react";
import type { Application } from "@/data/applications";
import { OnlineBadge } from "./ApplicationCard";
import { useLang } from "@/i18n/LanguageProvider";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type View = "web" | "mobile";

export function ApplicationPreviewModal({ app, onClose }: { app: Application; onClose: () => void }) {
  const { t, l } = useLang();
  const [view, setView] = useState<View>("web");
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shots = app.screenshots[view];
  const count = shots.length;

  const go = useCallback((dir: number) => { if (count) setIndex((i) => (i + dir + count) % count); }, [count]);
  const switchView = (v: View) => { setView(v); setIndex(0); };

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; prevFocus?.focus(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const shotAlt = (i: number) => `${t.modal.screenshot} ${app.name} ${view === "web" ? t.modal.web : t.modal.mobile} ${i + 1} ${t.modal.of} ${count}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="app-preview-title"
        className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-line bg-card shadow-2xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-start gap-4 border-b border-line p-5 sm:p-6">
          <Image src={app.logo} alt="" width={56} height={56} className="shrink-0 rounded-[14px]" />
          <div className="min-w-0 flex-1">
            <h2 id="app-preview-title" className="text-xl font-bold leading-tight">{app.name}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <OnlineBadge label={t.apps.online} />
              <span className="text-xs text-muted">{l(app.category)}</span>
            </div>
            <p className="mt-2 hidden text-sm text-muted sm:block">{l(app.description)}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t.modal.close} className="rounded-lg p-2 text-muted transition hover:bg-surface hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div role="tablist" aria-label="Preview" className="mx-auto mb-5 flex w-fit rounded-xl border border-line bg-surface p-1">
            {(["web", "mobile"] as View[]).map((v) => {
              const Icon = v === "web" ? Monitor : Smartphone;
              return (
                <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => switchView(v)}
                  className={cn("inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition", view === v ? "bg-brand text-white" : "text-muted hover:text-ink")}>
                  <Icon className="h-4 w-4" /> {v === "web" ? t.modal.web : t.modal.mobile}
                </button>
              );
            })}
          </div>

          {count === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">{t.modal.noShots}</p>
          ) : (
            <>
              <div className="relative flex items-center justify-center">
                {view === "web" ? (
                  <div className="w-full overflow-hidden rounded-xl border border-line bg-surface" style={{ maxWidth: "max(300px, calc((94vh - 470px) * 1.6))" }}>
                    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-3 hidden flex-1 truncate rounded-md bg-bg px-3 py-0.5 text-xs text-muted sm:block">{app.name}</span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img key={shots[index]} src={shots[index]} alt={shotAlt(index)} className="aspect-[16/10] w-full object-cover object-top" />
                  </div>
                ) : (
                  <div className="rounded-[2.2rem] border-[6px] border-[#1f2937] bg-[#1f2937] p-1 shadow-xl" style={{ width: "min(260px, max(180px, calc((94vh - 420px) / 2.15)))" }}>
                    <div className="relative overflow-hidden rounded-[1.7rem] bg-surface">
                      <span className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black/80" aria-hidden="true" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img key={shots[index]} src={shots[index]} alt={shotAlt(index)} className="aspect-[9/19.5] w-full object-cover object-top" />
                    </div>
                  </div>
                )}
                {count > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} aria-label={t.modal.prev} className="absolute left-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition hover:border-accent sm:left-2">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label={t.modal.next} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition hover:border-accent sm:right-2">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {count > 1 && (
                <div className="mt-4 flex justify-center gap-2">
                  {shots.map((src, i) => (
                    <button key={src} type="button" onClick={() => setIndex(i)} aria-label={shotAlt(i)} aria-current={i === index}
                      className={cn("overflow-hidden rounded-md border-2 transition", i === index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100")}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" className={cn("object-cover object-top", view === "web" ? "h-10 w-16 sm:h-12 sm:w-20" : "h-14 w-7 sm:h-16 sm:w-8")} />
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-2 text-center text-xs text-muted" aria-live="polite">{index + 1} / {count}</p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line p-4 sm:px-6">
          <a href={waLink(t.wa.product(app.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-4 w-4" /> {t.modal.ask}</a>
        </div>
      </div>
    </div>
  );
}
