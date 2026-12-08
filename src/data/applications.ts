/**
 * KATALOG APLIKASI
 * Untuk menambah aplikasi, cukup tambahkan satu objek baru ke array di bawah.
 * status: "active" | "development" | "coming-soon"
 * - active        : tombol "Open Application" menuju url
 * - development   : hanya informasi, tombol nonaktif
 * - coming-soon   : tombol nonaktif, tidak mengarah ke url
 * Logo: sementara memakai logo NB Projects. Ganti dengan file di public/images/applications/.
 */
export type AppStatus = "active" | "development" | "coming-soon";

export interface Application {
  name: string;
  description: string;
  category: string;
  logo: string;
  url: string;
  status: AppStatus;
}

export const applications: Application[] = [
  {
    name: "NB ERP",
    description: "Business Management System",
    category: "Business Management",
    logo: "/images/applications/nb-erp.svg",
    url: "https://example.com", // PLACEHOLDER
    status: "active",
  },
  {
    name: "NB CRM",
    description: "Customer Relationship Management",
    category: "Sales & Marketing",
    logo: "/images/applications/nb-crm.svg",
    url: "https://example.com", // PLACEHOLDER
    status: "development",
  },
  {
    name: "NB Inventory",
    description: "Inventory Management System",
    category: "Operations",
    logo: "/images/applications/nb-inventory.svg",
    url: "https://example.com", // PLACEHOLDER
    status: "coming-soon",
  },
];
