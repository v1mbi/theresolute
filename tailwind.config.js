/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      fontFamily: {
        lato: ['Lato', 'sans-serif'],
        signature: ['"Great Vibes"', 'cursive'],
        dancing: ['"Dancing Script"', 'cursive'],
        montserrat: ['Montserrat', 'sans-serif'],
        cookie: ['"Cookie"', 'cursive'],
        pacifico: ['"Pacifico"', 'cursive'],
        knewave: ['"Knewave"', 'cursive'],
      },
      
    },
  },
  plugins: [],
}

