/** @type {import('tailwindcss').Config} */

import { fontFamily } from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/assets/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {    
        color: {     //bg-color-1
          1: "#AC6AFF",2: "#FFC876",3: "#FF776F",
        },
        stroke: {   //add stroke
          1: "#26242C",
        },
        n: {        //bg-n-3
          1: "#FFFFFF",2: "#CAC6DD",3: "#ADA8C3",4: "#757185",5: "#3F3A52",6: "#252134",
          7: "#15131D",8: "#0E0C15",9: "#474060",10: "#43435C",11: "#1B1B2E",12: "#2E2A41",
          13: "#6C7275",
        },
      },

      fontFamily: {     //add fonts
        custom:["founders"],
        sans: ["var(--font-sora)", ...fontFamily.sans],
        code: "var(--font-code)",
        grotesk: "var(--font-grotesk)",
      },

      letterSpacing: {
        tagline: ".15em",
      },
      spacing: {
        0.25: "0.0625rem",
        7.5: "1.875rem",
        15: "3.75rem",
      },
      opacity: {
        15: ".15",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "linear",
      },
     
      borderWidth: {
        DEFAULT: "0.0625rem",
      },

      backgroundImage: {
        "radial-gradient": "radial-gradient(var(--tw-gradient-stops))",
        "conic-gradient": "conic-gradient(from 225deg, #FFC876, #79FFF7, #9F53FF, #FF98E2, #FFC876)",

        "bloopy":"linear-gradient(to right,#4cf5ef,#4b31f5)",
      },
    },
  },

  plugins: [
    plugin(function ({ addBase, addComponents, addUtilities }) {
      addBase({});

      addComponents({
        ".headlinex":{"@apply text-n-2  lg:text-[2.2rem] lg:max-w-[40rem] lg:leading-[3.5rem] md:text-[2rem]  md:max-w-[26rem] md:leading-[3rem] md:tracking-tight text-[1.8rem] max-w-[24rem] leading-[2.5rem]":{},},

        // ".h1": {
        //   "@apply font-semibold text-[2.5rem] leading-[3.25rem] ":
        //    {},}, 
      });

      addUtilities({
        ".tap-highlight-color": {
          "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)",
        },
        '.clip-corner': {
          clipPath: 'polygon(95% 0, 100% 25%, 100% 100%, 0 100%, 0 0)',
        },
        '.clip-corner-2': {
          clipPath: 'polygon(95% 0, 100% 25%, 100% 100%, 5% 100%, 0% 75% ,0 0)',
        },
      });

    }),
  ],
};