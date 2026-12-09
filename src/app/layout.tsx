import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SkipLink } from "@/components/SkipLink";
import { Splash } from "@/components/motion/Splash";
import { RouteProgress } from "@/components/motion/RouteProgress";
import { BackToTop } from "@/components/motion/BackToTop";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ["NB Projects", "custom software", "aplikasi custom", "konsultasi bisnis", "ERP", "HaRDcore", "NBerp", "KasirFlex", "kasUMKM", "OtoFlow", "KasRT", "payroll", "aplikasi kasir", "transformasi digital"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    siteName: site.name,
    url: site.url,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: site.logo, width: 512, height: 512, alt: site.name }],
  },
  twitter: { card: "summary", title: site.name, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0B0F19", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable}>
      <body>
        <LanguageProvider>
          <Splash />
          <RouteProgress />
          <SkipLink />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
