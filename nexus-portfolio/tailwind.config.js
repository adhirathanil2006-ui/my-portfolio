/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nexus: {
          bg: "#050508",
          surface: "#0c0c14",
          card: "rgba(14, 14, 24, 0.72)",
          violet: "#7c3aed",
          ultraviolet: "#a855f7",
          cyan: "#06b6d4",
          electric: "#38bdf8",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
