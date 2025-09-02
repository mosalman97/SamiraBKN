/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/index.tsx",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C47BA",
        lightgrey:"#979797",
        secondaryText:"#747688",
        black:"#120D26",
        lowlightgrey:"#9D9898",
        boxgrey:"#E5E5E5",
        filterblue:"#5D56F3",
      },
      fontFamily:{
        abeezeeitalic: ['ABeeZee-Italic']
      }
    },
  },
  plugins: [],
};