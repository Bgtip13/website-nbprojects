import type { Metadata } from "next";
import { ApplicationsContent } from "@/components/pages/ApplicationsContent";

export const metadata: Metadata = {
  title: "Applications",
  description: "Aplikasi NB Projects: HaRDcore, NBerp, KasirFlex, kasUMKM, OtoFlow, dan KasRT. / Live applications built by NB Projects.",
  alternates: { canonical: "/applications" },
};

export default function ApplicationsPage() {
  return <ApplicationsContent />;
}
