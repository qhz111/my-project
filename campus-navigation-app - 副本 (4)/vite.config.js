// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Capacitor 构建需要的设置（如果有）
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    outDir: "dist"
  }
});