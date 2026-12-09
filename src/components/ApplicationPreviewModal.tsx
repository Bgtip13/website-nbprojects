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
type Motion = "view" | "next" | "prev";
const VIEWS: View[] = ["web", "mobile"];
const CLOSE_MS = 250;

/** Gambar dengan skeleton shimmer sampai selesai dimuat, lalu fade-in. */
function Shot({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn(!loaded && "skeleton")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} onLoad={() => setLoaded(true)} ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true); }}
        className={cn("img-fade", loaded && "is-loaded", className)} />
    </div>
  );
}

export function ApplicationPreviewModal({ app, onClose }: { app: Application; onClose: () => void }) {
  const { t, l } = useLang();
  const [view, setView] = useState<View>("web");
  const [index, setIndex] = useState(0);
  const [motion, setMotion] = useState<Motion>("view");
  const [closing, setClosing] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const shots = app.screenshots[view];
  const count = shots.length;

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  }, [closing, onClose]);

  const go = useCallback((dir: 1 | -1) => {
    if (count < 2) return;
    setMotion(dir === 1 ? "next" : "prev");
    setIndex((i) => (i + dir + count) % count);
  }, [count]);

  const jump = (i: number) => { if (i === index) return; setMotion(i > index ? "next" : "prev"); setIndex(i); };
  const switchView = (v: View) => { if (v === view) return; setMotion("view"); setView(v); setIndex(0); };

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; prevFocus?.focus(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, requestClose]);

  const shotAlt = (i: number) => `${t.modal.screenshot} ${app.name} ${view === "web" ? t.modal.web : t.modal.mobile} ${i + 1} ${t.modal.of} ${count}`;
  const animClass = motion === "view" ? "view-in" : motion === "next" ? "slide-next" : "slide-prev";
  const stageKey = `${view}-${index}`;

  return (
    <div className={cn("modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6", closing && "is-closing")}
      onMouseDown={(e) => { if (e.target === e.currentTarget) requestClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="app-preview-title"
        className="modal-panel flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-line bg-card shadow-2xl sm:rounded-3xl">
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
          <button ref={closeRef} type="button" onClick={requestClose} aria-label={t.modal.close}
            className="rounded-lg p-2 text-muted transition duration-300 hover:rotate-90 hover:bg-surface hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div role="tablist" aria-label="Preview" className="relative mx-auto mb-5 grid w-fit grid-cols-2 rounded-xl border border-line bg-surface p-1">
            <span aria-hidden="true" className="tab-pill" style={{ width: "calc(50% - 4px)", transform: `translateX(${VIEWS.indexOf(view) * 100}%)` }} />
            {VIEWS.map((v) => {
              const Icon = v === "web" ? Monitor : Smartphone;
              return (
                <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => switchView(v)}
                  className={cn("relative z-10 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-300", view === v ? "text-white" : "text-muted hover:text-ink")}>
                  <Icon className="h-4 w-4" /> {v === "web" ? t.modal.web : t.modal.mobile}
                </button>
              );
            })}
          </div>

          {count === 0 ? (
            <p key={view} className="view-in rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">{t.modal.noShots}</p>
          ) : (
            <>
              <div className="relative flex items-center justify-center overflow-hidden"
                onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
                onTouchEnd={(e) => {
                  if (touchX.current === null) return;
                  const dx = e.changedTouches[0].clientX - touchX.current;
                  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
                  touchX.current = null;
                }}>
                {view === "web" ? (
                  <div key="web" className="view-in w-full overflow-hidden rounded-xl border border-line bg-surface" style={{ maxWidth: "max(300px, calc((94vh - 470px) * 1.6))" }}>
                    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-3 hidden flex-1 truncate rounded-md bg-bg px-3 py-0.5 text-xs text-muted sm:block">{app.name}</span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <div key={stageKey} className={cn("absolute inset-0", motion !== "view" && animClass)}>
                        <Shot src={shots[index]} alt={shotAlt(index)} className="h-full w-full object-cover object-top" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div key="mobile" className="view-in rounded-[2.2rem] border-[6px] border-[#1f2937] bg-[#1f2937] p-1 shadow-xl" style={{ width: "min(260px, max(180px, calc((94vh - 420px) / 2.15)))" }}>
                    <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.7rem] bg-surface">
                      <span className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black/80" aria-hidden="true" />
                      <div key={stageKey} className={cn("absolute inset-0", motion !== "view" && animClass)}>
                        <Shot src={shots[index]} alt={shotAlt(index)} className="h-full w-full object-cover object-top" />
                      </div>
                    </div>
                  </div>
                )}
                {count > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} aria-label={t.modal.prev} className="absolute left-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition duration-300 hover:-translate-x-0.5 hover:border-accent active:scale-90 sm:left-2">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label={t.modal.next} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur transition duration-300 hover:translate-x-0.5 hover:border-accent active:scale-90 sm:right-2">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {count > 1 && (
                <div key={view} className="stagger-in mt-4 flex justify-center gap-2">
                  {shots.map((src, i) => (
                    <button key={src} type="button" onClick={() => jump(i)} aria-label={shotAlt(i)} aria-current={i === index}
                      className={cn("overflow-hidden rounded-md border-2 transition duration-300", i === index ? "scale-105 border-accent" : "border-transparent opacity-50 hover:opacity-100")}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" className={cn("object-cover object-top", view === "web" ? "h-10 w-16 sm:h-12 sm:w-20" : "h-14 w-7 sm:h-16 sm:w-8")} />
                    </button>
                  ))}
                </div>
              )}
              {/* indikator titik */}
              <div className="mt-3 flex justify-center gap-1.5" aria-live="polite">
                <span className="sr-only">{index + 1} / {count}</span>
                {shots.map((src, i) => (
                  <span key={src} aria-hidden="true" className={cn("h-1.5 rounded-full transition-all duration-500", i === index ? "w-6 bg-accent" : "w-1.5 bg-line")} />
                ))}
              </div>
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
