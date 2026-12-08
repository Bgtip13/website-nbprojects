import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F19",
        surface: "#111827",
        card: "#151D2D",
        line: "#273449",
        brand: "#2563EB",
        accent: "#60A5FA",
        ink: "#F8FAFC",
        muted: "#94A3B8",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
