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
        paper: "#FAFAF7",
        ink: "#202321",
        canvas: "#f7f7f4",
        // brand green — matches the landing page's forest/lime identity
        navy: {
          DEFAULT: "#1e4938",
          50: "#eef2ee",
          100: "#d9e0da",
          400: "#55715f",
          600: "#1e4938",
          700: "#163529",
          900: "#0d1f18",
        },
        lime: {
          DEFAULT: "#b7d54d",
          50: "#f1f6e5",
          100: "#e3f0bb",
          600: "#8baa36",
          700: "#68853c",
        },
        // reserved for warnings/fail-states only — not a brand action color
        stamp: {
          DEFAULT: "#C4423E",
          50: "#FBEBEA",
          100: "#F5CFCD",
        },
        sage: {
          DEFAULT: "#4C6B57",
          50: "#EAF0EC",
          100: "#CFDED5",
        },
        mist: "#E8ECEF",
        parchment: "#f7f7f4",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        page: "0 1px 2px rgba(43,66,53,0.08), 0 12px 32px -12px rgba(43,66,53,0.18)",
        stamp: "0 0 0 3px rgba(196,66,62,0.15)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-4%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(104%)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        scan: "scan 1.4s ease-in-out",
        "fade-up": "fade-up 0.35s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
