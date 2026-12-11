import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Deployed on Vercel at the domain root, so assets are served from "/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
