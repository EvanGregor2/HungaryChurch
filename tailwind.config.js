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
        linen: "#EAE2D3",
        chalk: "#F5EFE4",
        sand: "#DDD3C0",
        rule: "#C6B9A1",
        ink: "#171513",
        umber: "#534C44",
        brass: {
          DEFAULT: "#B3904F",
          light: "#D6BE8A",
          hover: "#C5A25E",
          deep: "#876A34",
        },
        oxblood: {
          DEFAULT: "#7A1B21",
          deep: "#561116",
          pale: "#F2E4E4",
        },
        imperial: {
          DEFAULT: "#151311",
          deep: "#0E0D0B",
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "Palatino Linotype", "Georgia", "serif"],
        serif: ["var(--font-eb-garamond)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
