"use client";

import { useState } from "react";
import type { Application } from "@/data/applications";
import { ApplicationCard } from "./ApplicationCard";
import { ApplicationPreviewModal } from "./ApplicationPreviewModal";

export function ApplicationGrid({ apps }: { apps: Application[] }) {
  const [selected, setSelected] = useState<Application | null>(null);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((a) => <ApplicationCard key={a.slug} app={a} onOpen={setSelected} />)}
      </div>
      {selected && <ApplicationPreviewModal app={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
