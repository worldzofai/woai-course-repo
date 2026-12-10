# Notes app: the course repo

The practice project for the World of AI coding-agent courses (Claude Code, Codex, Cursor, Hermes Agent,
Antigravity, OpenCode). It's a small notes app with an Express API, a React front end and a SQLite
database. It is a little messy on purpose: the labs have you explore it, document it, fix its bugs and
add features with your agent.

## Setup in 5 minutes

### 1. Install the tools (once)

You need **Git**, **Node.js 24 LTS** (22.13 or newer works) and, for the GitHub labs, a GitHub account
and the **GitHub CLI** (`gh`).

| | macOS | Linux (Debian/Ubuntu) | Windows |
|---|---|---|---|
| Git | `xcode-select --install` | `sudo apt install git` | `winget install Git.Git` |
| Node 24 | `brew install node@24` or [nvm](https://github.com/nvm-sh/nvm): `nvm install 24` | nvm: `nvm install 24` | `winget install OpenJS.NodeJS.LTS` |
| GitHub CLI | `brew install gh` | [cli.github.com](https://cli.github.com) | `winget install GitHub.cli` |

Check with `node -v` (v24.x or v22.13+), `git --version` and `gh --version`. Then run `gh auth login` once.

On Windows, use PowerShell, Windows Terminal or Git Bash; every command below works in all three. If
`npm` says scripts are disabled in PowerShell, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

### 2. Get your own copy

**Fork** the repo on GitHub (use the link pinned in your course classroom), then clone your fork:

```bash
gh repo fork <course-repo-url> --clone
cd course-repo
```

A fork keeps the history and the `lab-02` tag the onboarding labs start from. On the fork, turn on
**Issues** (Settings > General > Features) and **Actions** (Actions tab > "I understand my workflows,
go ahead and enable them"). If `git tag` doesn't list `lab-02`, recreate it (it's the first commit):
`git tag lab-02 $(git rev-list --max-parents=0 HEAD)`.

Prefer a private copy? Use **Use this template** instead. Templates drop the history and tags, so for
the `lab-02` labs fetch the tag from the course repo: `git fetch <course-repo-url> tag lab-02`.

### 3. Install and set up for your course

```bash
npm install
npm run setup -- --course <your-course>
```

`<your-course>` is one of `claude-code`, `codex`, `cursor`, `hermes-agent`, `antigravity`, `opencode`.
Setup writes `.env` with the port and database path your lessons use, and creates the database with
26 sample notes. (Without it, the defaults are port 3000 and `server/notes.db`.)

| Course | API port | Database file |
|---|---|---|
| Claude Code | 3000 | `data/notes.db` |
| Codex | 3000 | `server/notes.db` |
| Cursor | 3000 | `data/notes.db` |
| Hermes Agent | 3001 | `data/notes.db` |
| Antigravity | 3000 | `server/data/notes.db` |
| OpenCode | 3000 | `server/data/notes.db` |

### 4. Run it

```bash
npm run dev     # API + web app; stop with Ctrl+C
npm test        # all tests, about 20 seconds the first time
```

Open http://localhost:5173. The web app forwards `/api` to the API port.

### 5. Create your lab issues

GitHub doesn't copy issues into forks or templates, so create the ones your labs use, **before you
open any issue or PR of your own** (that keeps the numbers the lessons mention, like #14):

```bash
npm run lab:issues -- --course <your-course> --dry-run   # preview
npm run lab:issues -- --course <your-course>
```

The script only ever writes to the repo your `origin` remote points to. See [ISSUES.md](ISSUES.md)
for every issue text if you'd rather create them by hand.

## Scripts

Run from the repo root.

| Command | What it does |
|---|---|
| `npm run dev` | API (`--watch`) and web app (Vite) together |
| `npm test` | Server and web tests (Vitest). One file: `npm test -- server/test/notes.test.js` |
| `npm run test:watch` | Tests in watch mode (never exits) |
| `npm run test:e2e` | Starts the real API on a spare port with a throwaway database |
| `npm run lint` / `npm run format` | ESLint / Prettier |
| `npm run build` | Production build of the web app into `web/dist/` |
| `npm run migrate` | Apply new files in `server/migrations/` |
| `npm run db:reset` | Delete the database and rebuild it with the sample notes |
| `npm run db:schema` | Regenerate `server/schema.sql` from the migrations |
| `npm run db:seed-many -- --count 10000` | Copy your database to `*.perf.db` and add 10,000 generated notes |
| `npm run setup -- --course <name>` | Write `.env` for your course and create the database |
| `npm run lab:issues -- --course <name>` | Create your course's lab issues on your fork |

Each half also works on its own: `npm test --prefix server`, `npm run lint --prefix web`,
`npm run dev --prefix server` (API only), `npm run reset-db --workspace server`.

## API

| Method | Path | Returns |
|---|---|---|
| GET | `/api/notes?page=1&limit=20` | `{ notes, page, limit, total }`, newest first |
| GET | `/api/notes?q=text` | Notes whose title contains `text` |
| GET | `/api/notes/:id` | One note |
| POST | `/api/notes` | Creates a note from `{ title, body?, tags? }` |
| PUT | `/api/notes/:id` | Updates `title`, `body` and/or `tags` |
| DELETE | `/api/notes/:id` | `{ deleted: true }` |
| GET | `/api/tags` | `[{ tag, count }]`, most used first |
| PUT | `/api/notes/:id/tags` | Replaces a note's tags |
| GET/POST | `/api/users` | Users (not used by the web app) |

Errors are JSON: `{ "error": "..." }`.

## Things that are on purpose

- **Bugs.** The app has known bugs for the bug-bash labs. Please don't send fixes upstream.
- **CI.** `.github/workflows/ci.yml` runs `test` (lint, tests, build) on every PR, and also a
  `test-utc` job on pushes to `main`, nightly and on demand. `test-utc` is red on `main` until you
  fix one of the bug-bash bugs. PR checks only include `test`.
- **Old code.** `server/legacy/` and `web/src/legacy/` aren't used anywhere.
- **No agent docs.** There's no `AGENTS.md`, `CLAUDE.md` or architecture doc. Writing them is a lab.
- **`lab-02` tag.** The repo as first "inherited", for the Module 2 onboarding labs
  (`git switch -c agents-md lab-02`).

## More

- [CONTRIBUTING.md](CONTRIBUTING.md): branches, commits and pull requests
- [ISSUES.md](ISSUES.md): the lab issues for each course
- [REQUIREMENTS.md](REQUIREMENTS.md): what each course needs from this repo (for maintainers)
- [samples/](samples/README.md): sample files for the video, website and productivity modules

## Troubleshooting

| Problem | Fix |
|---|---|
| `No such built-in module: node:sqlite` | Node is too old. Install Node 24 (`node -v`). |
| `EADDRINUSE: address already in use :::3000` | Something else uses the port. Stop it, or set `PORT=3002` in `.env`. |
| Web app shows "Could not load notes" | The API isn't running. Use `npm run dev` from the root, not `vite` alone. |
| Weird data after a lab | `npm run db:reset` |
| `npm ci` fails after switching branches | Delete `node_modules` and run `npm install`. |
