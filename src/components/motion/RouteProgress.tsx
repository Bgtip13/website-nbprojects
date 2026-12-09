"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type State = "idle" | "loading" | "done";

/** Garis progres tipis di atas layar saat berpindah halaman. */
export function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<State>("idle");
  const first = useRef(true);

  // Mulai saat link internal diklik
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setState("loading");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Selesai saat halaman baru tampil
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setState("done");
    const id = window.setTimeout(() => setState("idle"), 700);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <div aria-hidden="true" className={`route-progress ${state === "loading" ? "is-loading" : state === "done" ? "is-done" : ""}`} />;
}
