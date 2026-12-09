"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Menampilkan elemen dengan animasi saat masuk viewport.
 * - stagger: anak-anaknya muncul berurutan (cocok untuk grid kartu).
 * - delay  : tunda animasi (ms).
 */
export function Reveal({ as: Tag = "div", children, className, stagger = false, delay = 0, style }: {
  as?: ElementType; children: ReactNode; className?: string; stagger?: boolean; delay?: number; style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !stagger) return;
    const id = window.setTimeout(() => setSettled(true), 1100);
    return () => window.clearTimeout(id);
  }, [visible, stagger]);

  return (
    <Tag ref={ref} style={{ ...style, ...(delay ? { ["--delay" as string]: `${delay}ms` } : {}) }}
      className={cn(stagger ? "reveal-stagger" : "reveal", visible && "is-visible", settled && "is-settled", className)}>
      {children}
    </Tag>
  );
}
