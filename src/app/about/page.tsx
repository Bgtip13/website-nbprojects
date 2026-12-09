import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "Profil NB Projects: partner teknologi dan konsultasi bisnis untuk UMKM dan perusahaan. / Technology and business consulting partner for SMEs and companies.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
