import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // El-Kanemi brand palette — do not hardcode hex values in components, use these tokens
        emerald: {
          DEFAULT: "#0F5A42",
        },
        gold: {
          DEFAULT: "#C9A03D",
        },
        ink: {
          DEFAULT: "#080C0A", // dark
        },
        cream: {
          DEFAULT: "#F0EDE8", // off-white
        },
      },
      fontFamily: {
        // Placeholder stacks — swap for the typefaces Design specifies, then update here once
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      screens: {
        // Mobile-first is the project default; these are here for reference, not required
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
