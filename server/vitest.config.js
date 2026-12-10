import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "server",
    environment: "node",
    include: ["test/**/*.test.js"],
    // node:sqlite still prints an "experimental" warning on every run. Hide it.
    execArgv: ["--disable-warning=ExperimentalWarning"],
    // The tests share the local database file, so run one file at a time.
    fileParallelism: false,
  },
});
