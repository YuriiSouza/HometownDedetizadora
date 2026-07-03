import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1D5C3A",
          medium: "#2E7D54",
          light: "#E6F3EC",
        },
        cta: {
          DEFAULT: "#D95F1A",
          hover: "#E8701F",
          light: "#FEF0E7",
        },
        bg: {
          DEFAULT: "#F7F5F0",
          white: "#FFFFFF",
          muted: "#EFF0EB",
          green: "#E8F2EC",
        },
        ink: {
          DEFAULT: "#181810",
          secondary: "#5A5A52",
          muted: "#9A9A90",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1100px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.05)",
        hover: "0 2px 8px rgba(0,0,0,.08), 0 8px 32px rgba(0,0,0,.06)",
      },
      screens: {
        sm: "640px",
        mdx: "900px",
        lg: "1024px",
      },
    },
  },
  plugins: [],
};

export default config;
