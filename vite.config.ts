import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the app is served from /<repo>/, so the production build needs
// that base path. Dev stays at / so local `vite` is unaffected.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/disclosure-course-prototype/" : "/",
  plugins: [react()],
  server: {
    port: 5176,
  },
}));
