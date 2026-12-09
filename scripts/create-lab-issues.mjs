// Creates the labels and issues your course's labs expect, on YOUR copy of the repo.
// GitHub forks and templates don't copy issues, so every member runs this once.
//
//   npm run lab:issues -- --course codex --dry-run   # show what would be created
//   npm run lab:issues -- --course codex             # create them (needs `gh auth login`)
//   npm run lab:issues -- --list                     # list courses
//
// Options: --repo owner/name (default: the repo `gh` sees in this folder).
// Run it before you open any issue or PR, so the numbers match the lessons (#12, #14, ...).
// It is safe to run again: issues whose title already exists are skipped.
import { spawnSync } from "node:child_process";
import { COURSES, courseFromArgs, fail } from "./courses.mjs";
import { COURSE_ISSUES, ISSUES, LABELS } from "./lab-issues.mjs";

const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const option = (name) => {
  const i = argv.indexOf(name);
  return i === -1 ? undefined : argv[i + 1];
};

if (flag("--markdown")) {
  process.stdout.write(renderMarkdown());
  process.exit(0);
}

if (flag("--list") || argv.length === 0) {
  console.log("Courses:");
  for (const [id, course] of Object.entries(COURSES)) {
    console.log(`  ${id.padEnd(14)} ${course.name} (${COURSE_ISSUES[id].length} issues)`);
  }
  console.log("\nUsage: npm run lab:issues -- --course <name> [--dry-run] [--repo owner/name]");
  process.exit(0);
}

const courseId = courseFromArgs(argv, { required: true });
const dryRun = flag("--dry-run");
const repo = option("--repo");
const plan = COURSE_ISSUES[courseId].map((key, i) => ({ number: i + 1, key, ...ISSUES[key] }));

if (dryRun) {
  console.log(`Labels: ${LABELS.map((l) => l.name).join(", ")}\n`);
  for (const issue of plan) {
    const labels = issue.labels.length ? `  [${issue.labels.join(", ")}]` : "  (no label)";
    console.log(`#${String(issue.number).padEnd(3)} ${issue.title}${labels}`);
  }
  console.log(
    `\n${plan.length} issues for ${COURSES[courseId].name}. Run again without --dry-run to create them.`,
  );
  process.exit(0);
}

function run(args, input) {
  const result = spawnSync("gh", args, { input, encoding: "utf8" });
  if (result.error) {
    fail(
      "Couldn't run `gh`. Install the GitHub CLI (https://cli.github.com) and run `gh auth login`.",
    );
  }
  if (result.status !== 0)
    fail(`gh ${args.slice(0, 2).join(" ")} failed:
${result.stderr.trim()}`);
  return result.stdout.trim();
}

// Always name the repo explicitly. In a fork, plain `gh issue create` can default to the
// upstream course repo, and these issues belong on YOUR copy.
function originRepo() {
  const result = spawnSync("git", ["remote", "get-url", "origin"], { encoding: "utf8" });
  const match = result.stdout?.trim().match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/);
  if (!match)
    fail("Couldn't read a GitHub repo from `git remote get-url origin`. Pass --repo owner/name.");
  return match[1];
}

run(["auth", "status"]);
const target = repo ?? originRepo();
const info = JSON.parse(
  run(["repo", "view", target, "--json", "nameWithOwner,viewerPermission,hasIssuesEnabled"]),
);
if (!["ADMIN", "MAINTAIN", "WRITE"].includes(info.viewerPermission)) {
  fail(
    `You can't write to ${info.nameWithOwner}. Run this in your own fork or copy, or pass --repo.`,
  );
}
if (!info.hasIssuesEnabled) {
  fail(
    `Issues are turned off on ${info.nameWithOwner}. Turn them on in Settings > General > Features.`,
  );
}
console.log(`Creating ${COURSES[courseId].name} lab issues on ${info.nameWithOwner}
`);
const gh = (args, input) => run([...args, "--repo", info.nameWithOwner], input);

// Labels (--force updates colour and description if the label exists).
for (const label of LABELS) {
  gh([
    "label",
    "create",
    label.name,
    "--color",
    label.color,
    "--description",
    label.description,
    "--force",
  ]);
}
console.log(`Labels ready: ${LABELS.map((l) => l.name).join(", ")}`);

// Existing issues and PRs share one number sequence. Find the highest number used so far.
const existing = JSON.parse(
  gh(["issue", "list", "--state", "all", "--limit", "1000", "--json", "number,title"]),
);
const existingTitles = new Set(existing.map((i) => i.title));
const latest = JSON.parse(
  run([
    "api",
    `repos/${info.nameWithOwner}/issues?state=all&per_page=1&sort=created&direction=desc`,
  ]),
);
const startsAt = latest.length ? latest[0].number + 1 : 1;
if (startsAt !== 1 && !plan.some((issue) => existingTitles.has(issue.title))) {
  console.log(
    `This repo already has ${startsAt - 1} issues/PRs, so new numbers start at #${startsAt}.`,
  );
}
let mismatches = 0;

for (const issue of plan) {
  if (existingTitles.has(issue.title)) {
    console.log(`skip  "${issue.title}" (already exists)`);
    continue;
  }
  const args = ["issue", "create", "--title", issue.title, "--body-file", "-"];
  if (issue.labels.length) args.push("--label", issue.labels.join(","));
  const url = gh(args, issue.body);
  const number = Number(url.split("/").pop());
  for (const comment of issue.comments ?? []) {
    gh(["issue", "comment", String(number), "--body-file", "-"], comment);
  }
  if (number !== issue.number) mismatches++;
  console.log(
    `#${number}  ${issue.title}${number !== issue.number ? `  (lessons call it #${issue.number})` : ""}`,
  );
}

console.log(`\nDone: ${plan.length} issues for ${COURSES[courseId].name}.`);
if (mismatches > 0) {
  console.log(
    `${mismatches} issue numbers differ from the lessons because the repo already had issues or PRs.\n` +
      "That's fine: match issues by title. `gh issue list --label bug-bash` still works.",
  );
}

// ---------------------------------------------------------------------------
// ISSUES.md
// ---------------------------------------------------------------------------

function renderMarkdown() {
  const out = [];
  out.push(`# Lab issues

<!-- Generated by \`node scripts/create-lab-issues.mjs --markdown > ISSUES.md\`. Edit scripts/lab-issues.mjs instead. -->

The labs ask you to pick up GitHub issues (\`gh issue list --label bug-bash\`, "implement issue #14").
GitHub forks and templates **don't copy issues**, so you create them on your own copy, once, before
you open any issue or pull request of your own:

\`\`\`bash
gh auth login                                     # once
npm run lab:issues -- --course <your-course> --dry-run
npm run lab:issues -- --course <your-course>
\`\`\`

Courses: ${Object.keys(COURSES)
    .map((id) => `\`${id}\``)
    .join(", ")}. On a repo with no issues or PRs yet, the numbers match the lessons exactly.
If you already opened something, the numbers shift: match issues by title instead.

No \`gh\`? Create the issues by hand from the texts below (title, labels, body), in the order of your course's table.

## Labels

| Label | Meaning |
|---|---|
${LABELS.map((l) => `| \`${l.name}\` | ${l.description} |`).join("\n")}

Issues with no label are there on purpose, for the triage labs.
`);

  for (const [id, keys] of Object.entries(COURSE_ISSUES)) {
    out.push(`## ${COURSES[id].name} (\`--course ${id}\`)\n`);
    out.push("| # | Title | Labels |\n|---|---|---|");
    keys.forEach((key, i) => {
      const issue = ISSUES[key];
      const labels = issue.labels.length ? issue.labels.map((l) => `\`${l}\``).join(" ") : "none";
      out.push(`| ${i + 1} | [${issue.title}](#${key}) | ${labels} |`);
    });
    out.push("");
  }

  out.push("## Issue texts\n");
  for (const [key, issue] of Object.entries(ISSUES)) {
    out.push(`### <a id="${key}"></a>${issue.title}\n`);
    out.push(
      `Labels: ${issue.labels.length ? issue.labels.map((l) => `\`${l}\``).join(", ") : "none"}\n`,
    );
    out.push(issue.body.replace(/^/gm, "> ").replace(/^> $/gm, ">"));
    for (const comment of issue.comments ?? []) {
      out.push(`\nComment:\n\n${comment.replace(/^/gm, "> ").replace(/^> $/gm, ">")}`);
    }
    out.push("");
  }
  return out.join("\n") + "\n";
}
