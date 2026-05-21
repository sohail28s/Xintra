/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  important: true,
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        main: "#f3f4f7",
        primary: "rgb(92, 103, 247)",
        secondary: "rgb(158, 92, 247)",
        warning: "rgb(255, 198, 88)",
        info: "rgb(14, 165, 232)",
        success: "rgb(33, 206, 158)",
        danger: "rgb(251, 66, 66)",
        orange: "rgb(254, 124, 88)",
        pink: "rgb(254, 84, 155)",
        dark: "rgb(10, 10, 10)",
        primary02: "rgba(92, 103, 247, 0.2)",
        formtext : "#212B37",
        "theme-blue": "#5c67f7",
        "theme-green": "#21ce9e",
        "theme-magenta": "#e354d4",
        "theme-yellow": "#ffc658",
        "theme-hotpink": "#ff5d9f",
        "theme-purple": "#9e5cf7",
        "theme-coral": "#ff8e6f",
        "theme-red": "#fb4242",
        "theme-cyan": "rgb(14,165,232)",

        "dark-bg": "rgb(45,45,48)", // The lighter dark (Main Page Background)
        "dark-card": "rgb(25,25,28)", // The deeper dark (Navbar, Sidebar, Cards, Modals)
        "dark-input": "#ffffff0d", // Slightly lighter than card for search inputs
        "dark-text-main": "#ffffff80", // Default muted text in dark mode
        "dark-text-title": "#ffffffcc", // Headings and active text
        "dark-border": "rgba(255,255,255,0.05)", // Subtle lines
        "dark-hover": "rgba(255,255,255,0.03)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [
  require('@tailwindcss/typography'),
],
};
