import type { Metadata } from "next";
import { ContactContent } from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hubungi NB Projects via WhatsApp, email, atau Instagram. / Contact NB Projects via WhatsApp, email, or Instagram.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactContent />;
}
