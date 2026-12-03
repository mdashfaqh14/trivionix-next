import type { Config } from "tailwindcss";

/**
 * Caprix design tokens.
 * The original template is authored on a 1440px artboard inside an 80px gutter,
 * scaled with a single CSS unit:  --u = (100vw - 160px) / 1440  (1 "u" = 1 artboard px).
 * Tailwind exposes the tokens; section layout itself uses the `--u` system in /styles.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#FFFFFF", 50: "#F7EFEF", 100: "#F9F3F3", 200: "#F4EAEA", 300: "#E9D6D6" },
        lime: { DEFAULT: "#FF2A2A", soft: "#FF5252", dot: "#F52020" },
        ink: { DEFAULT: "#15151C", deep: "#0E0E14", warm: "#15151C", 600: "#4E4E4E", 500: "#595959", 400: "#373737" },
        olive: { DEFAULT: "#A75E5E", line: "#A89393", border: "#D4AEAE" },
        smoke: { DEFAULT: "#C3C3C3", light: "#DBDBDB", card: "#363636", muted: "#CDCDCD", rule: "#7F7F7F" },
      },
      fontFamily: {
        display: ["var(--font-gilda)", "Gilda Display", "serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        tight: ["var(--font-inter-tight)", "Inter Tight", "sans-serif"],
      },
      letterSpacing: { display: "-0.03em" },
      transitionTimingFunction: {
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
        material: "cubic-bezier(0.4, 0, 0.2, 1)",
        "faq-collapse": "cubic-bezier(0, 1, 0, 1)",
      },
      keyframes: {
        scrollText: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        smoothFadeIn: {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "scroll-text": "scrollText 30s linear infinite",
        marquee: "marquee 60s linear infinite",
        "smooth-fade-in": "smoothFadeIn 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
      },
      screens: { mobile: { max: "768px" }, tablet: { max: "900px" } },
    },
  },
  plugins: [],
};

export default config;
