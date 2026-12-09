"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Application } from "@/data/applications";
import { ApplicationCard } from "./ApplicationCard";
import { ApplicationPreviewModal } from "./ApplicationPreviewModal";
import { Reveal } from "./motion/Reveal";

/** animate: "scroll" = muncul saat di-scroll, "instant" = langsung berurutan (dipakai saat filter). */
export function ApplicationGrid({ apps, animate = "scroll" }: { apps: Application[]; animate?: "scroll" | "instant" }) {
  const [selected, setSelected] = useState<Application | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const cards = apps.map((a) => <ApplicationCard key={a.slug} app={a} onOpen={setSelected} />);
  return (
    <>
      {animate === "scroll" ? (
        <Reveal stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards}</Reveal>
      ) : (
        <div className="stagger-in grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards}</div>
      )}
      {/* Portal ke <body> agar posisi fixed tidak terpengaruh animasi transform di elemen induk */}
      {mounted && selected && createPortal(<ApplicationPreviewModal app={selected} onClose={() => setSelected(null)} />, document.body)}
    </>
  );
}
