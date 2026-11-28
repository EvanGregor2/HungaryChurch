/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: "#F5F1E8",
        chalk: "#FAF8F3",
        sand: "#EAE3D4",
        rule: "#D4CBB8",
        ink: "#1A1816",
        umber: "#59534A",
        brick: {
          DEFAULT: "#944028",
          deep: "#732E1B",
          pale: "#F2E5DF",
        },
        cypress: {
          DEFAULT: "#273A2D",
          deep: "#1B2920",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
