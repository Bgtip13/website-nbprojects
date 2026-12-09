/** template.tsx dirender ulang setiap pindah halaman, sehingga animasi masuk selalu berjalan. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
