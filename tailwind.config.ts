import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A1F17",
        forest: { 950: "#06281C", 900: "#0B3D2B", 800: "#0F5132", 700: "#14683F", 600: "#1B8250" },
        leaf: "#2FA36B",
        harvest: "#E3A82B",
        paper: "#F6F8F5",
        mist: "#E4ECE6",
        slate2: "#52625A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1280px" },
      keyframes: { ticker: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } } },
      animation: { ticker: "ticker 60s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
