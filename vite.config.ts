import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "FeBoCore",
      formats: ["es", "cjs"],
      fileName: (format) =>
        format === "cjs" ? "fe-bo-core.cjs" : "fe-bo-core.es.js",
    },
    rollupOptions: {
      external: ["react", "react-dom"],
    },
  },
})
