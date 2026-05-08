import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      entryRoot: "src",
      insertTypesEntry: true,
      rollupTypes: true,
      tsconfigPath: "./tsconfig.build.json",
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    preserveSymlinks: false,
  },

  css: {
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },

  build: {
    outDir: "dist",
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "TiptapEditor",
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format}.js`,
      cssFileName: "style",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "antd",
        "dayjs",
      ],
    },
  },
});
