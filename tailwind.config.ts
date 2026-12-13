import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#142B45",
          dark: "#0C1B2C",
          light: "#1E3D5E",
        },
        brand: {
          DEFAULT: "#1685C7",
          dark: "#0F6A9E",
          light: "#3FA9E0",
        },
        silver: {
          DEFAULT: "#AEB8C2",
          light: "#D8DEE4",
        },
        energy: {
          DEFAULT: "#FACC15",
          soft: "#FDE68A",
        },
        ink: "#202030",
        teal: "#164E52",
      },
      fontFamily: {
        sans: ["var(--font-b-nazanin)", "Tahoma", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
