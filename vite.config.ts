import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => ({
  // GitHub Pages เสิร์ฟจาก subpath /marisa-portfolio/
  // Cloudflare Workers + dev เสิร์ฟจาก root
  // build ปกติ = Pages; build --mode workers = Workers
  base: command === "build" && mode !== "workers" ? "/marisa-portfolio/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
