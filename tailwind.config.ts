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
        cream: {
          50: "#FDFCF9",
          100: "#FBF8F2",
          200: "#F5EFE4",
          300: "#EFE5D5",
          400: "#E2D3BE",
        },
        ink: {
          DEFAULT: "#141210",
          pure: "#0D0B0A",
          muted: "#4A453F",
          subtle: "#797269",
        },
        chili: {
          DEFAULT: "#E02B20",
          hover: "#C92218",
          subtle: "#FDF0EE",
          dark: "#9E1810",
        },
        cheddar: {
          DEFAULT: "#F59E0B",
          warm: "#FFB020",
          light: "#FEF3C7",
          dark: "#B45309",
        },
        pickle: {
          DEFAULT: "#15803D",
          light: "#DCFCE7",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "Oswald", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        tactile: "3px 3px 0px #141210",
        "tactile-sm": "2px 2px 0px #141210",
        "tactile-lg": "5px 5px 0px #141210",
        "tactile-chili": "3px 3px 0px #9E1810",
        "tactile-cheddar": "3px 3px 0px #B45309",
        "tactile-hover": "4px 4px 0px #141210",
        "tactile-pressed": "1px 1px 0px #141210",
      },
      keyframes: {
        "badge-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "badge-pulse": "badge-pulse 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        float: "float 4s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
