"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

export function Logo() {
  const { t } = useLang();
  return (
    <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label={`${site.name} - ${t.nav.homeLabel}`}>
      <Image src={site.logo} alt="" width={36} height={36} priority className="rounded-[10px]" />
      <span>{site.name}</span>
    </Link>
  );
}
