// npm run dev: start the API (port 3000) and the web app (port 5173) together.
// Stop both with Ctrl+C.
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const processes = [
  { name: "api", command: "npm run dev -w server" },
  { name: "web", command: "npm run dev:vite -w web" },
];

const children = processes.map(({ name, command }) => {
  const child = spawn(command, { cwd: root, shell: true, stdio: ["inherit", "pipe", "pipe"] });
  const prefix = `[${name}] `;
  for (const stream of [child.stdout, child.stderr]) {
    let buffered = "";
    stream.on("data", (chunk) => {
      buffered += chunk.toString();
      const lines = buffered.split(/\r?\n/);
      buffered = lines.pop();
      for (const line of lines) console.log(prefix + line);
    });
  }
  child.on("exit", (code) => {
    console.log(`${prefix}stopped (exit code ${code})`);
    stopAll();
  });
  return child;
});

let stopping = false;
function stopAll() {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode === null) child.kill();
  }
}

process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);
