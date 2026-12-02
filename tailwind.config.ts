import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#F7FFFD',
          brand: '#5BB9A6',
          accent: '#A7E3D4',
        },
        surface: '#FFFFFF',
        text: {
          DEFAULT: '#2D3A3A',
          muted: '#6F7E7E',
        },
        border: '#E0E8E6',
      },
    },
  },
  plugins: [],
};
export default config;
