import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        muted: "#64707d",
        line: "#d9e1e7",
        brand: "#0b6b5c",
        accent: "#c78b2d",
        danger: "#b42318"
      },
      boxShadow: {
        soft: "0 10px 24px rgba(23,32,38,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
