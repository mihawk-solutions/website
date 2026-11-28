import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./test/setup.ts"],
    include: ["test/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      include: [
        "features/home/**/*.{ts,tsx}",
        "components/ui/**/*.{ts,tsx}",
        "lib/**/*.{ts,tsx}",
        "hooks/**/*.ts",
        "components/motion/**/*.{ts,tsx}",
        "services/**/*.ts",
        "app/api/**/*.ts",
        "config/**/*.ts",
        "Types/**/*.ts",
      ],
    },
  },
});
