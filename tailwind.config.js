/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    /* container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
    }, */

    screens: {
      xxs: "200px",
      xs: "474px",
      sm: "640px",
      md: "768px",
      lg: "1023px",
      xl: "1280px",
      "2xl": "1536px",
    },

    extend: {
      fontSize: {
        xs: "1.4rem",
        base: "2rem",
        sm: "2.5rem",
        "2sm": "4rem",
        md: "6rem",
        lg: "8rem",
        xl: "12rem",
        "2xl": "16rem",
      },

      height: {
        '25': '27rem',
        '30': '40rem',
        '50': '55rem',
      },
    },
  },
  plugins: [],
}

