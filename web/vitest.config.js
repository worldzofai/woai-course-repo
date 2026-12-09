import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    name: "web",
    environment: "jsdom",
    include: ["src/**/*.test.{js,jsx}"],
    setupFiles: ["./src/test/setup.js"],
    // Run the web tests in the team's time zone unless TZ is set.
    env: { TZ: process.env.TZ || "Europe/Berlin" },
  },
});
