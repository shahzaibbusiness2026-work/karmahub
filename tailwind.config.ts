import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF5F0",
          100: "#FFE8DE",
          200: "#FFD1BD",
          500: "#D83A2F",
          600: "#B92E28",
          700: "#9E2A24",
        },
        navy: "#0F1E2E",
        ivory: "#FFF8F2",
        beige: "#F4E9DF",
        success: "#16A34A",
        info: "#3B82F6",
        warning: "#F59E0B",
        danger: "#EF4444",
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
