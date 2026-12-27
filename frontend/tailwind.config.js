import preset from '../packages/design-system/tailwind/preset.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '../packages/design-system/**/*.{js,ts,jsx,tsx}',
  ],
  plugins: [],
};
