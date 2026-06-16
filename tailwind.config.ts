import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cedar: "#9B623D",
        charcoal: "#17201E",
        moss: "#51624E",
        copper: "#C98243",
        bone: "#F5F0E8",
        ink: "#111715"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(17, 23, 21, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
