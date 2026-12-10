import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm grays (replaces Tailwind's cool gray everywhere)
        gray: {
          50: "#faf9f7",
          100: "#f4f1ec",
          200: "#e7e2da",
          300: "#d3ccc1",
          400: "#a39b8f",
          500: "#7a7268",
          600: "#5c554d",
          700: "#433e38",
          800: "#2a2622",
          900: "#1a1715",
          950: "#0f0d0c",
        },
        dark: "#0c0b0a",
        "dark-card": "#141210",
        "dark-border": "#2a2622",
        light: "#f4f1ec",
        "light-card": "#fbf9f6",
        "light-border": "#e3ddd3",
        accent: "#ff6b35",
        "accent-light": "#ff8f63",
        "accent-deep": "#d9480f",
        "accent-glow": "#ff6b3540",
        success: "#10b981",
        ink: "#0c0b0a",
        "ink-soft": "#161412",
        ember: "#ff6b35",
        "ember-soft": "#ffb38a",
        bone: "#ece8e1",
      },
      fontFamily: {
        sans: ["'Space Grotesk'", "Inter", "system-ui", "sans-serif"],
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
        grotesk: ["'Space Grotesk'", "Inter", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
        drift: "drift 18s ease-in-out infinite",
        "drift-slow": "drift 26s ease-in-out infinite reverse",
        "rise-in": "riseIn 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(8vw, -6vh) scale(1.15)" },
          "66%": { transform: "translate(-6vw, 5vh) scale(0.9)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(40%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern":
          "linear-gradient(to right, #2a262220 1px, transparent 1px), linear-gradient(to bottom, #2a262220 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
    },
  },
  plugins: [],
};
export default config;