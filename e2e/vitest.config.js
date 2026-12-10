import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// The end-to-end suite starts the real API on a spare port with a throwaway database.
// It is slower than `npm test`, so it runs separately: npm run test:e2e
export default defineConfig({
  test: {
    name: "e2e",
    root: fileURLToPath(new URL("..", import.meta.url)),
    include: ["e2e/**/*.e2e.test.js"],
    testTimeout: 30000,
    hookTimeout: 30000,
  },
});
