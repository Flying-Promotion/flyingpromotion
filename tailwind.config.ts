import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#060806",
        "ink-soft": "#1C2719",
        green: "#8EE05A",
        paper: "#EEF7E6",
        amber: "#F0BC55",
        "on-green": "#1D3310",
        "on-amber": "#3D2B06",
        "on-ink": "#C3D1BA",
        error: "#A3210F",
      },
      fontFamily: {
        display: ["var(--font-anybody)", "sans-serif"],
        body: ["var(--font-schibsted)", "sans-serif"],
      },
      transitionTimingFunction: {
        paste: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
