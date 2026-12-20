import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "light-primary": "#8EE05A",
        "light-on-primary": "#0A1206",
        "light-primary-container": "#B8F28A",
        "light-on-primary-container": "#8EE05A",
        "light-secondary": "#F0BC55",
        "light-on-secondary": "#241803",
        "light-secondary-container": "#182416",
        "light-on-secondary-container": "#F8F7F1",
        "light-error": "#FF6B57",
        "light-on-error": "#060806",
        "light-surface": "#060806",
        "light-surface-container-lowest": "#0A0E09",
        "light-surface-container-low": "#121A11",
        "light-surface-container": "#182216",
        "light-surface-container-high": "#1F2B1D",
        "light-surface-container-highest": "#283725",
        "light-on-surface": "#F8F7F1",
        "light-on-surface-variant": "#D2CFC2",
        "light-outline": "#465942",
        "light-outline-variant": "#243022",
        "light-inverse-surface": "#0B100A",
        "light-inverse-on-surface": "#F8F7F1",
      },
      borderRadius: {
        none: "0px",
        sm: "0px",
        DEFAULT: "0px",
        md: "0px",
        lg: "0px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "32px",
      },
      fontFamily: {
        display: ["var(--font-instrument-serif)", "serif"],
        headline: ["var(--font-dm-sans)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        label: ["var(--font-space-mono)", "monospace"],
      },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "68px", letterSpacing: "-1.2px", fontWeight: "400" }],
        "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.5px", fontWeight: "400" }],
        "headline-lg": ["44px", { lineHeight: "48px", letterSpacing: "-0.6px", fontWeight: "400" }],
        "headline-lg-mobile": ["28px", { lineHeight: "32px", letterSpacing: "-0.3px", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.3px", fontWeight: "500" }],
        "headline-sm": ["18px", { lineHeight: "24px", letterSpacing: "-0.1px", fontWeight: "600" }],
        "body-lg": ["17px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.2px", fontWeight: "600" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.6px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "14px", letterSpacing: "0.8px", fontWeight: "400" }],
      },
      transitionDuration: {
        "state-change": "120ms",
        "surface-enter": "220ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
