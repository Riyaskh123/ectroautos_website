/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#12161C",
          soft: "#1B212B",
          line: "#2A323D",
        },
        paper: "#F4F5F7",
        amber: {
          DEFAULT: "#FFB020",
          dim: "#B97D12",
        },
        alert: "#E5383B",
        signal: "#2D6CDF",
      },
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      keyframes: {
        beacon: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        "beacon-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
        "hero-float": {
          "0%, 100%": { transform: "translateY(0px) rotateY(0deg)" },
          "50%": { transform: "translateY(-12px) rotateY(4deg)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "counter-ring": {
          "0%": { strokeDashoffset: "283" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "beacon": "beacon 1.4s ease-in-out infinite",
        "beacon-ring": "beacon-ring 1.8s ease-out infinite",
        "hero-float": "hero-float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
    },
  },
  plugins: [],
};