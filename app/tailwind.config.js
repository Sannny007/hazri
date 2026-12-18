/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{ts,tsx}"], 
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: { brand: "#FF5C35", ink: "#1D1F3D", paper: "#F2EDE3" },
    },
  },
  plugins: [],
};