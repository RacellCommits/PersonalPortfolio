import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 is wired in through its dedicated Vite plugin, so there is no
// tailwind.config.js to maintain — the design tokens live in src/index.css.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // bind to 0.0.0.0 so cloud previews can reach the dev server
    port: 3000,
  },
});
