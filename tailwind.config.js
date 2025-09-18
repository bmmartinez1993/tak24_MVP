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
        helvetica: ["Helvetica", "sans-serif"],
      },
      keyframes: {
        'pulse-star': {
          // Starts and ends at normal size, pulses bigger in the middle
          '0%': { transform: 'scale(0)' },
          '100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
      },
      animation: {
        // Renamed for clarity
        'pulse-star': 'pulse-star 0.4s ease-in-out forwards',
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        highlight: 'var(--highlight)',
        hover: 'var(--hover)',
      },      
      spacing: {},
    },
  },
  plugins: [],
};
