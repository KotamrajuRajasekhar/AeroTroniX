import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/", // Change this from "./" to "/"
  publicDir: "public", // Explicitly set public directory
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
});