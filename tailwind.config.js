/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        tug: {
          dark: '#1F2235',   // Bleu foncé profond (Background principal)
          input: '#31364F',  // Bleu gris pour les inputs
          inputBorder: '#464C6B', // Bordure légère des inputs
          primary: '#4338ca', // Bleu TUG (Indigo 700) - pour les liens/focus
          secondary: '#1A1E2E', // Bouton très sombre
          gray: '#C8C8C8', // Fond gris du bas
        }
      }
    },
  },
  plugins: [],
}
