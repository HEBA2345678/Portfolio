/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E13",
          soft: "#10141B",
          line: "#1E242E",
        },
        paper: {
          DEFAULT: "#F7F4EC",
          soft: "#EFEBE0",
          line: "#DFDACB",
        },
        cloud: "#E7E9EE",
        signal: {
          DEFAULT: "#4FD1C5",
          dim: "#3AA89E",
          bright: "#7BE8DC",
        },
        mist: "#8B93A3",
        graphite: "#5B5F6A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(79,209,197,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(79,209,197,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(0,0,0,0.35)",
        glow: "0 0 40px -8px rgba(79,209,197,0.35)",
      },
      borderRadius: {
        card: "1.25rem",
      },
    },
  },
  plugins: [],
};
