import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite bundles the React app and runs the dev server.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    // The earlier class project lives in old-work and is not part of this app.
    watch: { ignored: ["**/old-work/**"] },
    fs: { deny: ["**/old-work/**"] },
  },
  preview: { host: "0.0.0.0", port: 4173 },
});
