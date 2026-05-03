import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        figtree: ["Figtree", "sans-serif"],
        lexend: ["Lexend Deca", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        allside: "2.41px 2.41px 4.81px 4.81px rgba(174, 174, 192, 0.4)",
        allsideInner: "-1.6px -1.6px 4.81px 0px rgba(255, 255, 255, 1)",
        allsideThick: "0px 0px 4.8px 1px #00000026",
        softElevation: `0px 6px 4px 0px #00000040`,
        combined:
          "0px 10px 23px 0px #0000001A, 0px 261px 73px 0px #00000000, 0px -8px 20px -5px #00000040",
        customCombined:
          "0px 10px 23px 0px #0000001A, 0px 260px 73px 0px #00000000",
        customCombined1:
          "0px 32px 71px 0px #0000001A, 0px 513px 205px 0px #00000003, 0px 802px 224px 0px #00000000",
        customFaq: `1px 1px 4px 0px #0000000D,5px 5px 7px 0px #0000000A, 12px 10px 10px 0px #00000008, 
                22px 18px 11px 0px #00000003, 
                34px 29px 12px 0px #00000000`,
      },
      colors: {
        theme: "#3A4E5F",
        "sub-theme": "#777A7D",
        "theme-orange": "#FF8267",
        "theme-blue": "#263238",
        "theme-light-blue": "#F2F4F8",
      },
      screens: {
        xxs: "320px",
        vxs: "360px",
        xs: "425px",
        cxs: "500px",
        sm: "640px",
        md: "768px",
        cmd: "888px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1360px",
        "3xl": "1440px",
      },
    },
  },
  plugins: [
    plugin(function ({ addComponents }) {
      addComponents({
        ".section-gap": {
          marginTop: "80px",
          "@screen md": {
            marginTop: "80px",
          },
          "@screen lg": {
            marginTop: "100px",
          },
        },
        ".section-gap-inner": {
          paddingTop: "30px",
          "@screen md": {
            paddingTop: "50px",
          },
          "@screen lg": {
            paddingTop: "60px",
          },
        },
        //
        ".heading-gap-bottom": {
          marginBottom: "40px",
          "@screen md": {
            marginBottom: "45px",
          },
          "@screen lg": {
            marginBottom: "50px",
          },
        },
        //
        ".subHeading-gap-top": {
          marginTop: "20px",
          "@screen md": {
            marginTop: "30px",
          },
          "@screen lg": {
            marginTop: "35px",
          },
        },
        //
      });
    }),
  ],
};
export default config;
