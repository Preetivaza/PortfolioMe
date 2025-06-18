// // tailwind.config.js or tailwind.config.ts

// /** @type {import('tailwindcss').Config} */

// const config = {
//   content: [
//     "./pages/**/*.{js,ts,jsx,tsx}",
//     "./components/**/*.{js,ts,jsx,tsx}",
//     "./app/**/*.{js,ts,jsx,tsx}"
//   ],
//   theme: {
//     extend: {
//       scrollBehavior: ['smooth'],
//     },
//   },
//   plugins: [],
// };

// export default config;

/** @type {import('tailwindcss').Config} */
const config = {
  
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: 'class', // ✅ Enables dark mode
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
