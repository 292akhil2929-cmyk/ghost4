/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#06070b",
        panel: "#0d1017",
        panel2: "#121621",
        panel3: "#171b27",
        line: "rgba(255,255,255,0.08)",
        lineStrong: "rgba(255,255,255,0.14)",
        text: "#f5f7fb",
        muted: "#8c95a8",
        accent: "#7c9cff",
        accentSoft: "rgba(124,156,255,0.14)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,156,255,0.16), 0 18px 80px rgba(7,10,18,0.55)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
