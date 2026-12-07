import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 is wired in through its dedicated Vite plugin, so there is no
// tailwind.config.js to maintain — the design tokens live in src/index.css.
export default defineConfig({
  // Served from https://racellcommits.github.io/PersonalPortfolio/, so every
  // built asset URL has to carry that prefix. Change this if the repo is
  // renamed to <user>.github.io (then it becomes "/") or given a custom domain.
  base: "/PersonalPortfolio/",
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // bind to 0.0.0.0 so cloud previews can reach the dev server
    port: 3000,
  },
});
