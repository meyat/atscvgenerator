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
        ink: "#1C2321",
        navy: {
          DEFAULT: "#1F3A5F",
          50: "#EEF2F6",
          100: "#D7E0E9",
          400: "#3D6289",
          600: "#1F3A5F",
          700: "#162B47",
          900: "#0D1A2B",
        },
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
        parchment: "#F1EFE7",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        page: "0 1px 2px rgba(28,35,33,0.06), 0 12px 32px -12px rgba(28,35,33,0.18)",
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
