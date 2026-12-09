import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  // PORT comes from the repo-root .env, like the API's.
  const env = loadEnv(mode, "..", "");
  const api = `http://localhost:${env.PORT || 3000}`;

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: { "/api": api },
    },
    preview: {
      port: 4173,
      proxy: { "/api": api },
    },
  };
});
