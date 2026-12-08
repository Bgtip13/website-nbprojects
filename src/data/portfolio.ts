/**
 * DATA PORTFOLIO
 * Semua item di bawah adalah CONTOH (isSample: true), bukan proyek klien.
 * Ganti dengan proyek nyata dan set isSample ke false.
 */
export interface Project {
  name: string;
  thumbnail: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  isSample: boolean;
}

export const projects: Project[] = [
  {
    name: "Sistem Inventori",
    thumbnail: "/images/logo.svg",
    category: "Operations",
    description: "Contoh format proyek: manajemen stok dan pergudangan.",
    technologies: ["Next.js", "PostgreSQL"],
    status: "Contoh",
    isSample: true,
  },
  {
    name: "Dashboard Penjualan",
    thumbnail: "/images/logo.svg",
    category: "Sales & Marketing",
    description: "Contoh format proyek: monitoring penjualan dan pelanggan.",
    technologies: ["React", "TypeScript"],
    status: "Contoh",
    isSample: true,
  },
  {
    name: "Evaluasi Proses Bisnis",
    thumbnail: "/images/logo.svg",
    category: "Consulting",
    description: "Contoh format proyek: analisis dan optimalisasi alur kerja.",
    technologies: ["Process Mapping", "Workshop"],
    status: "Contoh",
    isSample: true,
  },
];
