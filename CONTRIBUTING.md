# Contributing

Two kinds of people change this repo: **course members** working on their own fork, and
**maintainers** changing the course repo itself. Both follow the same basics.

## Working on your fork (course members)

1. Start from an up-to-date `main`: `git switch main && git pull`.
2. One branch per change. The labs name most branches for you (`first-feature`, `bug-bash`,
   `feature/search-api`, `fix/pagination`); otherwise use `feature/…`, `fix/…`, `docs/…` or `tooling/…`.
3. Before you push: `npm run lint && npm test`. Both must pass.
4. Commit messages: one short line in the imperative ("Return 404 for missing notes"), then a blank
   line and the why if it isn't obvious. Add `Closes #N` when the commit or PR finishes an issue.
5. Open a pull request with `gh pr create`. Say what changed, why, and how you tested it; for issues with
   acceptance criteria, list each criterion and the test that covers it.
6. Merge when the `test` check is green and you've read the whole diff yourself.

House rules that keep the labs working:

- **Never edit an old migration.** Add a new numbered file in `server/migrations/`, run `npm run migrate`,
  then `npm run db:schema` and commit the regenerated `server/schema.sql`.
- **Tests never touch your real database.** Server tests use an in-memory SQLite database
  (`server/test/helpers.js`).
- **Don't commit** `.env`, database files (`*.db`), `logs/` or `web/dist/`. `.gitignore` covers them.
- `npm run db:reset` gets you back to the 26 sample notes at any time.

## Changing the course repo (maintainers)

The repo is shared by six courses whose lessons quote its file names, commands, ports, issue numbers
and even its bugs. Before you change anything, check [REQUIREMENTS.md](REQUIREMENTS.md) for the
lessons that depend on it.

- **Keep the seeded bugs on `main`.** They're listed in `instructor/README.md` (keep that folder out of
  the public repo). If you change code near one, run `npx vitest run --config instructor/vitest.config.js`:
  every test there must still fail, and `git apply --check instructor/solutions/all-fixes.patch` must still apply.
- **`npm test` must stay green** on a fresh clone, on macOS, Linux and Windows. Only the CI `test-utc` job
  is allowed to be red (seeded date bug).
- **Lab issues** live in `scripts/lab-issues.mjs`. After editing, regenerate the docs with
  `node scripts/create-lab-issues.mjs --markdown > ISSUES.md`, and keep each course's list in order:
  position = issue number in the lessons.
- **Don't add** `AGENTS.md`, `CLAUDE.md`, `.cursor/`, `.claude/`, `.agents/`, `.codex/`, `.hermes/`, an
  architecture doc, a health endpoint or a search endpoint. Members build those in the labs.
- **The `lab-02` tag** marks the "inherited" starting point (root commit). Don't move it.
- Keep dependencies minimal. SQLite comes from Node's built-in `node:sqlite`; please don't add an ORM or
  a native module.
- Mockups are rendered from `instructor/mockup-src/` (commands in `instructor/README.md`).
- Bump `version` in the three `package.json` files together.
