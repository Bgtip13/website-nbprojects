import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label={`${site.name} - Beranda`}>
      <Image src={site.logo} alt="" width={32} height={32} priority className="rounded-lg" />
      <span>{site.name}</span>
    </Link>
  );
}
