import type { Metadata } from "next";
import { ServicesContent } from "@/components/pages/ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description: "Layanan NB Projects: aplikasi custom, sistem manajemen bisnis, konsultasi bisnis, dan transformasi digital. / Custom apps, business systems, consulting, and digital transformation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesContent />;
}
