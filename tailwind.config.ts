import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        surface: "#0A0A0B",
        card: "#111113",
        line: "rgba(255,255,255,0.08)",
        electric: {
          DEFAULT: "#4F7BFF",
          dim: "#3A5BCC",
        },
        violet: {
          DEFAULT: "#6E2EFF",
          dim: "#5320C2",
        },
        cyan: {
          DEFAULT: "#00E0FF",
          dim: "#00AECC",
        },
        ink: "#FFFFFF",
        fog: "#B8B8B8",
        smoke: "#6F6F76",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "clamp-hero": "clamp(3rem, 9vw, 9rem)",
        "clamp-xl": "clamp(2.5rem, 6vw, 5.5rem)",
        "clamp-lg": "clamp(2rem, 4vw, 3.5rem)",
        "clamp-md": "clamp(1.5rem, 2.5vw, 2.25rem)",
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #4F7BFF 0%, #6E2EFF 100%)",
        "grad-accent": "linear-gradient(135deg, #00E0FF 0%, #4F7BFF 100%)",
        "grad-radial-glow":
          "radial-gradient(circle at center, rgba(79,123,255,0.35) 0%, rgba(110,46,255,0.12) 35%, transparent 70%)",
        "noise": "url('/noise.png')",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(79,123,255,0.45)",
        "glow-cyan": "0 0 50px -10px rgba(0,224,255,0.4)",
        "glow-violet": "0 0 60px -10px rgba(110,46,255,0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(255,255,255,0.05)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-vertical": {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(-50%)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(1deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-vertical": "marquee-vertical 22s linear infinite",
        scanline: "scanline 2.6s cubic-bezier(0.4,0,0.2,1) infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
      },
      letterSpacing: {
        tightest: "-0.06em",
        tighter: "-0.04em",
        widest: "0.32em",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
