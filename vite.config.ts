import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        legacy: resolve(process.cwd(), "index.html"),
        corePreview: resolve(process.cwd(), "core-preview.html"),
        mapWorkbench: resolve(process.cwd(), "map-workbench.html"),
        stage1Workbench: resolve(process.cwd(), "stage1-workbench.html"),
      },
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    clearMocks: true,
    restoreMocks: true,
  },
});
