/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // The SubMastery demo palette, kept in one place so every page matches.
        ink: "#0d1526",
        muted: "#5b667a",
        line: "#e3e8f0",
        page: "#f5f7fb",
        card: "#ffffff",
        accent: { DEFAULT: "#1a56db", soft: "#eaf0ff", hover: "#1746b8" },
        amber: { DEFAULT: "#b45309", soft: "#fdf3e3" },
        green: { DEFAULT: "#15803d", soft: "#e9f7ef" },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: { card: "14px" },
      borderColor: { DEFAULT: "#e3e8f0" },
    },
  },
  plugins: [],
};
