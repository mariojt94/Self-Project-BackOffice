import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // Exposes server to 0.0.0.0
    port: 5173,
    watch: {
      usePolling: true, // Ensures hot-reload works across Windows/macOS/WSL2
    },
  },
});
