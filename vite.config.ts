import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite + React setup. Nothing custom: Netlify builds it with
// "npm run build" and serves "dist", and Lovable can import the repo as is.
export default defineConfig({
  plugins: [react()],
});
