import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 20px 60px rgba(14, 165, 233, 0.25)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top left, rgba(14,165,233,.25), transparent 30%), radial-gradient(circle at top right, rgba(251,191,36,.2), transparent 28%), linear-gradient(180deg, #08111f 0%, #0b1320 60%, #101827 100%)"
      }
    }
  },
  plugins: []
} satisfies Config;
