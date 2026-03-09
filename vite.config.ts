import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    plugins: [
      react(), // Fast React compiler (SWC)
    ],

    server: {
      host: true, // Allows access from local network
      port: 8080,
      strictPort: true,
      open: true, // Opens browser automatically
      hmr: {
        overlay: true, // Shows errors during development
      },
    },

    preview: {
      port: 4173,
      strictPort: true,
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: {
      outDir: "dist",
      emptyOutDir: true,
      sourcemap: isDev,

      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },

      chunkSizeWarningLimit: 1000,
    },

    optimizeDeps: {
      include: ["react", "react-dom"],
    },

    publicDir: "public",
  };
});