// The six courses that use this repo, and the local settings each course's lessons assume.
export const COURSES = {
  "claude-code": { name: "Claude Code", port: 3000, databasePath: "data/notes.db" },
  codex: { name: "Codex", port: 3000, databasePath: "server/notes.db" },
  "hermes-agent": { name: "Hermes Agent", port: 3001, databasePath: "data/notes.db" },
  antigravity: { name: "Antigravity", port: 3000, databasePath: "server/data/notes.db" },
  opencode: { name: "OpenCode", port: 3000, databasePath: "server/data/notes.db" },
  cursor: { name: "Cursor", port: 3000, databasePath: "data/notes.db" },
};

export function courseFromArgs(argv, { required = false } = {}) {
  const i = argv.indexOf("--course");
  const id = i === -1 ? undefined : argv[i + 1];
  if (!id) {
    if (required) fail(`Pass --course <name>. One of: ${Object.keys(COURSES).join(", ")}`);
    return undefined;
  }
  if (!COURSES[id]) fail(`Unknown course "${id}". One of: ${Object.keys(COURSES).join(", ")}`);
  return id;
}

export function fail(message) {
  console.error(message);
  process.exit(1);
}
