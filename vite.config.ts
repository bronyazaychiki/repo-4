import { defineConfig } from "vitest/config";
import { version } from "./package.json";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  test: {
    globals: true,
    environment: "jsdom",
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: [
        "src/domain/**",
        "src/presentation/store/**",
        "src/presentation/composables/**",
        "src/presentation/directives/**",
      ],
      exclude: [
        "src/main.ts",
        "src/router/**",
        "**/*.d.ts",
        "**/*.spec.ts",
        "src/presentation/language/**",
      ],
    },
  },
});
