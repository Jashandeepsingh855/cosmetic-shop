import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#1b3720",
        "primary-container": "#274a2e",
        "on-primary": "#ffffff",
        "on-primary-container": "#a7cca9",
        "secondary": "#51664d",
        "secondary-container": "#dce8d7",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#4a5946",
        "tertiary": "#8a6d1a",
        "tertiary-container": "#d9b854",
        "tertiary-fixed": "#f2cb66",
        "background": "#FAF8F5",
        "surface": "#FAF8F5",
        "surface-bright": "#FAF8F5",
        "surface-dim": "#dedcd8",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#F4F1EC",
        "surface-container": "#EDE9E2",
        "surface-container-high": "#E5E0D7",
        "surface-container-highest": "#DDD8CE",
        "surface-variant": "#E5E0D7",
        "on-surface": "#111813",
        "on-surface-variant": "#3B443D",
        "outline": "#858E86",
        "outline-variant": "#C8CDC7",
        "error": "#ba1a1a",
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        full: "9999px",
      },
      spacing: {
        "margin-mobile": "1.25rem",
        "margin": "2.5rem",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        editorial: ["Cormorant Garamond", "Georgia", "serif"],
        "headline-lg": ["Cormorant Garamond", "Georgia", "serif"],
        "headline-md": ["Plus Jakarta Sans", "-apple-system", "sans-serif"],
        "headline-sm": ["Plus Jakarta Sans", "-apple-system", "sans-serif"],
        "body-lg": ["Plus Jakarta Sans", "sans-serif"],
        "body-md": ["Plus Jakarta Sans", "sans-serif"],
        "body-sm": ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
