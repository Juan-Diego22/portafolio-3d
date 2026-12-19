/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#08090d",
        secondary: "#9fb0ff",
        accent: "#ffb454",
        tertiary: "#171a21",
        "black-100": "#11141b",
        "black-200": "#08090d",
        "white-100": "#eaf0ff",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #080f20",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-night":
          "radial-gradient(ellipse at 50% 82%, rgba(255, 180, 84, 0.14) 0%, transparent 65%)",
      },
    },
  },
  plugins: [],
};
