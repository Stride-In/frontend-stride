/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        stride: {
          ink: "#0D2B4E",
          navy: "#0A223E",
          sky: "#F5F7FA",
          soft: "#F0F4F8",
          line: "#E0E7EF",
          teal: "#1D9E75",
          mint: "#7ee8d8",
          text: "#0D2B4E",
          muted: "#5A6A80",
        },
      },
      borderRadius: {
        stride: "16px",
      },
      boxShadow: {
        stride: "0 8px 32px rgba(13, 43, 78, 0.10)",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
