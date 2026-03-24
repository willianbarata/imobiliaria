import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0A09",
        sand: "#F3EEE5",
        dune: "#C9BBA6",
        bronze: "#B08D57"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0,0,0,0.35)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 30px 90px rgba(0,0,0,0.55)"
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "10%": { transform: "translate3d(-2%, -4%, 0)" },
          "20%": { transform: "translate3d(-6%, 2%, 0)" },
          "30%": { transform: "translate3d(3%, -7%, 0)" },
          "40%": { transform: "translate3d(-3%, -3%, 0)" },
          "50%": { transform: "translate3d(8%, 2%, 0)" },
          "60%": { transform: "translate3d(3%, 6%, 0)" },
          "70%": { transform: "translate3d(6%, -5%, 0)" },
          "80%": { transform: "translate3d(-6%, -2%, 0)" },
          "90%": { transform: "translate3d(-1%, 6%, 0)" }
        }
      },
      animation: {
        grain: "grain 7s steps(10) infinite"
      }
    }
  },
  plugins: []
} satisfies Config;

