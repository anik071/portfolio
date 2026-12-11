import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repo at https://anik071.github.io/portfolio/
// Override with BASE=./ for a portable build (e.g. local preview from disk).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE ?? "/portfolio/",
});
