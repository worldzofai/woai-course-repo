// Loads the repo-root .env file (if there is one) before anything else reads process.env.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(rootDir, ".env");

if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}
