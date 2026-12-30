import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { conditions: ["@shipitfast/source", ...defaultClientConditions] },
  // tauri.conf.json points at this address, so another port would leave the window empty.
  server: {
    host: "127.0.0.1",
    port: 1420,
    strictPort: true,
    // Cargo writes thousands of files here, and each one could reload the page.
    watch: { ignored: ["**/src-tauri/**"] },
  },
  clearScreen: false,
  build: { outDir: "dist/web" },
});
