/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Tajawal", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#effaf8",
          100: "#d8f3ee",
          500: "#0f9b8e",
          600: "#0f766e",
          700: "#115e59",
          900: "#123b38"
        }
      },
      boxShadow: {
        card: "0 18px 55px rgba(18, 59, 56, 0.12)"
      }
    }
  },
  plugins: []
};
