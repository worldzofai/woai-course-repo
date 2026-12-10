import { defineConfig } from "vitest/config";

// `npm test` at the repo root runs both test projects.
export default defineConfig({
  test: {
    projects: ["server", "web"],
  },
});
