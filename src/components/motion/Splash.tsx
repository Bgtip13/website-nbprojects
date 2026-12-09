"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const MIN_VISIBLE = 650; // ms, agar animasi logo sempat terlihat

/** Layar loading saat website pertama kali dibuka (bukan saat pindah halaman). */
export function Splash() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE - performance.now());
      window.setTimeout(() => setDone(true), wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const failSafe = window.setTimeout(() => setDone(true), 3000);
    return () => { window.removeEventListener("load", finish); window.clearTimeout(failSafe); };
  }, []);

  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setGone(true), 550);
    return () => window.clearTimeout(id);
  }, [done]);

  if (gone) return null;
  return (
    <div className={`splash ${done ? "is-done" : ""}`} aria-hidden="true">
      <div className="flex flex-col items-center gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={site.logo} alt="" width={88} height={88} className="splash-logo rounded-[22px]" />
        <div className="splash-bar" />
      </div>
      <noscript><style>{`.splash{display:none}`}</style></noscript>
    </div>
  );
}
