/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/app/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
        aeonik: ["Aeonik", "sans-serif"],
        playfair: ["Playfair", "sans-serif"],
        helvetica: ["Helvetica", "sans-serif"]
      },
      spacing: {},
    },
  },
  plugins: [],
};
