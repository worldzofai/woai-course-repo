# Requirements: what the courses need from this repo

For maintainers. Six courses tell members to "clone the course repo": Claude Code (CC), Codex (CX),
Cursor (CU), Hermes Agent (HA), Antigravity (AG) and OpenCode (OC). This file maps every assumption
their lessons make to where the repo meets it, and records how conflicting assumptions were resolved.
Lesson numbers are the Skool export's `NNN` (Antigravity also uses Module.Lesson). Sources:
`course-updates/<course>/course-repo-requirements.md` and `export/<course>/`.

## Decisions at a glance

1. **One repo, per-course settings.** Ports and database paths differ between courses, so
   `npm run setup -- --course <name>` writes a `.env` that matches that course's lessons.
2. **Fork + issue script.** Members fork (keeps history and the `lab-02` tag), then run
   `npm run lab:issues -- --course <name>`, which recreates that course's issues in order so the
   numbers in the lessons line up. `ISSUES.md` has every text for doing it by hand.
3. **A superset of seeded bugs.** `main` carries 14 small bugs; each course's issue list picks the five
   its bug bash describes. Answer key: `instructor/README.md`.
4. **Old search vs new search.** A legacy `?q=` title filter exists from day one (and carries the
   search bugs). The feature-sprint issues build a separate `GET /api/notes/search`.
5. **Green where the lessons need green.** `npm test` passes on a fresh clone and PR checks pass;
   only the post-merge/nightly CI job `test-utc` is red, for the "fails only in CI" bug.
6. **Two starting points.** Tag `lab-02` (root commit) is the raw "inherited" app for the Module 2
   onboarding labs; `main` adds the fixes, docs and tooling every other lab uses.

## Requirement coverage

### App and stack

| Requirement | Lessons | In the repo |
|---|---|---|
| Notes app: Express API in `server/`, React + Vite in `web/`, SQLite | all courses | Express 5, React 19, Vite 8, `node:sqlite` (no native modules) |
| npm workspaces; `npm install` / `npm ci` at the root installs both | CX 007 008 070, HA 014 020, AG 1.1 | root `package.json` `workspaces: [server, web]` |
| `npm run dev` starts API + web; web on 5173 with `/api` proxied | CC 016, CX 012 013, AG 1.1 6.x, HA 031, OC 013 033 | `scripts/dev.js`; `web/vite.config.js` proxies to `PORT` |
| `npm run dev` inside `web/` serves the UI and reaches the API | AG 1.1 5.6, HA 031 036 115 | `web/package.json` `dev` runs both |
| `npm run dev` inside `server/` = API on 3000 | OC 033 | `server/package.json` `dev` |
| API on 3000 | CC 121, CX 013, CU 070 127, OC 033 | default `PORT=3000` |
| API on 3001 | HA 080 133 135 | `setup --course hermes-agent` writes `PORT=3001` |
| Server entry `server/index.js` | CC 007 036, HA 010 047 055, OC 080 | starts the app, migrates, seeds on first run |
| Express app / routes mounted in `server/server.js` | CX 013 017 021 067 068, CC 007 (GIF) | `createApp()` + error middleware |
| `server/db.js` DB helpers, `db.prepare()` with `?` | CC 007 014, CX 015-018 024 030 077, AG 3.4 5.3, HA 016 025, OC 046 080, CU 031 | yes |
| `server/routes/notes.js` (list, get, create, update, delete, `?q=`, `limit`/`page`), JSON `{ error }` | all | yes; SQL inline (CX "refactor later") |
| `asyncHandler` convention / "error wrapper" | CC 031, OC 011 | `server/lib/asyncHandler.js`, used by `notes.js` |
| `server/routes/tags.js`, `server/routes/users.js` (refactor and characterization targets) | HA 039 040 044 | yes, inconsistent error shapes on purpose |
| `server/lib/slugify.js`, untested, odd edge cases | CC 035, OC 040 044 | yes |
| `server/legacy/`, `web/src/legacy/`: dead code nothing imports | CC 014 016 018, CU | yes |
| Numbered migrations `001_init.sql`…`003_add_tags.sql`, `npm run migrate` | CC 029, CX 030 034 053, AG 5.3, HA 032 051 140, OC 027 029 033 048 | yes; 004 is left for members |
| `server/schema.sql`, generated, never edited by hand | CC 007 014 015 044, OC (generated file) | `npm run db:schema` |
| `npm run db:reset` / `npm run reset-db --workspace server` | CC 016 017 023 025, CX 030 033, HA 019 021, CU 031 | both names exist |
| Seed: ≥25 notes, note 7 without tags, "Groceries", "Café" | CX 029 041 061 071, HA 016 031 124 | 26 notes; notes 3 and 7 have `tags = NULL` |
| Seed script for ~10,000 notes in a copy of the DB | CC 037 | `npm run db:seed-many -- --count 10000` (writes `*.perf.db`) |
| `logs/server.log` with timestamps | CC 034 074, OC 038 | `server/logger.js` |
| Root `package.json` `version` (health endpoint returns it) | CC 012, CX 013, HA 014 | `1.4.0` |
| `.env.example`; `.env` git-ignored | HA 062, OC 027 029 055 056 088 090, AG 4.4 4.6 14.x | yes, with a dummy `NOTES_ADMIN_TOKEN` to protect |
| `.worktreeinclude` listing `.env` | CX 064 068 | yes |
| `web/src/App.jsx` (`h1`, `notes`), `NoteForm.jsx`, `NoteList.jsx`, `NoteCard.jsx`, `Footer.jsx`, `api.js` | CC 014 015 028, CX 004 015 016 024 025, AG 1.4 2.1, HA 010 014, OC 003 015 017 | yes |
| `web/src/theme.css` with CSS variables, `web/src/components/Button.jsx` | CC 066 075 102, AG 2.1, HA 010 031, OC 032 061 | yes |
| `web/src/components/NoteEditor.jsx` (Save button) | CX 039 041 | yes |
| `web/src/utils/formatDate.js` + test | CX 035 041 | yes |
| `web/src/utils/date.js` exporting `formatDate` | AG 2.1 3.4, HA 015 | re-exports `formatDate`, adds `isToday` |
| Footer with hard-coded "© 2023 Notes App" | CC 002 012, AG 2.1 2.6 11.4, HA 010 072, OC 003 066 | yes |
| `web/index.html` page title to edit | CX 012 | `<title>notes</title>` |
| `web/dist/` generated and ignored | CX 018 | yes |
| Must **not** exist: `server/auth.js`, Redis, `npm run test:all`, health route, search route, `AGENTS.md`, `CLAUDE.md`, `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.hermes/` | CC 014 016 018, AG 3.1-3.5, CX 015 019, OC 017 021 | none exist |

### Tests and tooling

| Requirement | Lessons | In the repo |
|---|---|---|
| `npm test` at root runs server + web, fast, green on a fresh clone | all courses | Vitest projects; 15 tests, ~15 s cold |
| Server tests in `server/test/` incl. `notes.test.js`, separate DB | CC 005 030, CX 018 024 031, AG 3.4 5.x, HA 021 032, OC 033 034 040 | in-memory SQLite per test file |
| Web tests next to components (`*.test.jsx`) | AG 9.3, OC 034 054 | `NoteCard.test.jsx`, `formatDate.test.js` |
| `npm test --prefix server` / `--prefix web`, `npm test -- <file>` | OC 003 015 022 027 031 034 | yes |
| `npm run test:watch` that never exits | CX 018 | yes |
| `npm run lint` (root and `--prefix web`) | CC 016, CX 018 043 048, HA 010 052, OC 025 029 039 044 050 070 093 | ESLint 10 flat config |
| `npm run build` (web) | CC 016, CX 024 033, AG 8.5, OC 039 | yes |
| Prettier installed; `npm run format` | CC 044 051, AG 9.5, HA 063 065, OC 035 037 056 | yes |
| Node version stated | CC 054 078, AG §9, HA 019 | `.nvmrc` 24, `engines` `^22.13 || >=24`, README |
| CI runs tests on PRs (`gh pr checks`, `gh run view --log-failed`) | CC 032 034 040, CX 035 041, AG 7.1 7.6 7.7, OC 036 038 044, CU 042 | `.github/workflows/ci.yml` job `test` (lint, test, build) |
| CI in UTC so the date bug fails only in CI | CX 035 041, AG 7.1 7.7, CU 042, OC 044 | job `test-utc` (push to `main`, nightly, `workflow_dispatch`) |

### GitHub, issues and labels

| Requirement | Lessons | In the repo |
|---|---|---|
| Members get their own copy to push, PR and run Actions on | CC 005 011 068 075, CX 039 070-074 130, AG 12.x, HA 080 084 088, OC 031 036 081 | fork (README step 2); template also documented |
| Issues on the member's repo despite forks not copying issues | HA §5, AG 5.1 5.6 7.7 | `npm run lab:issues -- --course <name>` |
| Labels `good-first-lab`, `feature-sprint`, `bug-bash`, `bug`, `enhancement`, `question` | CC 012 027 032 039 040, CU 014 042, HA 036 044, AG 6.6 7.6, OC 036 044 081 085 | created by the script |
| Unlabelled issues for triage | CC 077 079, OC 081 085 | 3-5 per course |
| CC #14 search with acceptance criteria (+ spec `docs/specs/search.md`) | CC 027 033 | #14 "Search notes (API)"; spec shipped |
| CX #12 "Archive notes (API)" AC1-AC4, #13 archive UI, #21-#25 bug bash | CX 028 033 041 | exact |
| AG #12 "Pin notes to the top" (5.1 text), #14 / #15 search API / UI, #27-#31 bug bash | AG 5.1 5.6 7.6 7.7 | exact |
| HA #12 thin "Add search" with maintainers disagreeing on case, AC2 "empty q returns all notes"; #14 PATCH title; #20 three AC + long thread | HA 030 033 034 037 | exact |
| OC #14 search notes with "out of scope: the editor"; `feature-sprint` API + UI | OC 031 036 | #14, #15 |
| CU bug bash: one with a stack trace, one CI-only, one intermittent | CU 042 | #9 (trace), #10 (CI), #11 (double save) |
| Mockups `mockups/note-card.png` (date top-right) and `docs/mockups/archive.png` | CC 028, OC 032 037, CX 029 033 | both, sources in `instructor/mockup-src/` |

### Seeded bugs (all on `main`; IDs from `instructor/README.md`)

| Bug | Courses (issue #) |
|---|---|
| S1 empty/missing title → 500 (stack trace from `.trim()`) | CC 002 #9, CU #9, HA #15, OC 038 043 #9; AG 12.6 (members file it) |
| S2 deleting a shared note → 500 | CC 002 #10, HA #16, OC #10 |
| S3 deleting a missing note says deleted | AG #30 |
| S4 `GET /api/notes/7` → 500 (`split` of null) | CX #21 |
| S5 `GET /api/notes/:id` missing → 500 | HA 080 #21 (`bug`, not bug-bash) |
| S6 page 2 skips a note | CC #12, CU #12, CX #22, HA #17, OC #12 |
| S7 `?q=don't` / `?q=it's` → 500 (string-built SQL) | CU #13, CX 038 #23, AG #28, HA #18, OC #11 |
| S8 `?q=` crashes when a match has no tags | CC 034 #11, AG #27 |
| S9 `limit=abc` → 500 | CC 072; issue #16 (CC, CU, OC) or #9 (CX, HA, AG) |
| S10 `?q=` case-sensitive ("GRO") | OC 034 (TDD), triage issue "Search doesn't find my grocery note" |
| W1 hard-coded footer year | `good-first-lab` #2 everywhere |
| W2 double-click Save → two notes | CX 039 #25, CU #11 |
| W3 date test fails only in CI | CC #13, CU #10, CX #24, HA #19, AG #31, OC #13 |
| W4 Delete button hidden at 390 px | AG 6.6 #29 |

Plus the onboarding "mess": two JSON shapes in `notes.js`, `{ message }` vs `{ error }`, an unused users
API, CORS `*`, string-built `VACUUM INTO`, dead legacy folders (CX 015 019, HA 016 020, AG 3.1-3.5, OC 017 021).

### Starting state ("you inherit it messy")

| Requirement | Lessons | In the repo |
|---|---|---|
| Tag `lab-02` = legacy starting point | HA 016 020 | root commit, tagged |
| Module 2 branch/tag with broken root `npm test`, a test script that needs the DB, a generated file, an unused route | OC 017 021 022 | `lab-02`: root `test` = npm's "no test specified"; server tests need `reset-db` first; `schema.sql`; `users.js` |
| One-line README, no `AGENTS.md`, no architecture docs | CX 015 019, AG 3.1-3.5, OC 017 019 021 | `lab-02` README is one line; `main`'s README covers setup only |
| "Release notes since the last tag" has a tag to start from | AG 8.1 8.6 | `lab-02` |

### Sample material

| Requirement | Lessons | In the repo |
|---|---|---|
| CSV of names (50 rows) | CC 095-100, CX 096-103, CU 112 | `samples/data/customers.csv` |
| Old local-business site + `menu.csv` | CC 103 105 108, CX 104-111, CU 101 103 | `samples/site/riverside-bakery/`, `samples/data/menu.csv` |
| Logo SVG | CC 098, CX 102 | `samples/logo/logo.svg` |
| `my-admin` (`inbox/`, `finance/bills.md`, `digest/`), bank CSV | CC 113-115, CX 112-119 | `samples/my-admin/` |
| Small Obsidian vault | CC 113, CX 112-119, CU 118 | `samples/vault/` |
| Chapters for a pandoc ebook | CC 125, CX 126-131 | `samples/guide/` |
| Talking-head video, B-roll, music, voice | CC 087-093, CX 088-095, HA 098-104 138 139 | not shipped (size, rights); ffmpeg commands in `samples/README.md` make stand-ins |
| Hardware (ESP32, Pi), `POST /api/readings` | CC 117-121, CU 127, HA 133 | members' own boards; endpoint built in the lab |

## Conflicts and how they were resolved

1. **Database path.** Four answers: `data/notes.db` (CC, CU, HA), `server/notes.db` (CX; CC 058, CU 057),
   `server/data/notes.db` (AG, OC). Resolved with `DATABASE_PATH` in `.env`, set per course by
   `npm run setup`. Default `server/notes.db`. `.gitignore` ignores `*.db` anywhere.
2. **API port.** HA uses 3001, everyone else 3000. `PORT` in `.env` (setup sets 3001 for Hermes); the Vite
   proxy follows it.
3. **Server entry.** `index.js` starts the server, `server.js` builds the app, so both names in the lessons
   are real files. OC 061's `server/app.js` doesn't exist (see edits below).
4. **Search (AG Module 7 vs Module 5; CC "no search yet"; CX's existing `?q=`; OC's case-sensitive search).**
   `GET /api/notes?q=` is a legacy, case-sensitive title filter with string-built SQL, present from day one.
   The search feature issues ask for a new `GET /api/notes/search` and say explicitly "leave the old `?q=`
   filter alone; it has its own bug reports". So AG #27/#28 exist before and after members build search in
   5.6, CX #23 is the same code, and OC 034's "GRO" test fails until someone fixes case handling.
5. **Issues don't copy into forks or templates.** We recommend a **fork** (keeps history and `lab-02`;
   `gh repo fork --clone` also sets `upstream`) and ship `scripts/create-lab-issues.mjs`, which creates
   the labels and the course's issues in lesson order, always on the `origin` repo (never upstream), and
   skips titles that already exist. On a repo with no issues/PRs yet the numbers match the lessons
   exactly; otherwise it reports the shift and members match by title. A template repo was rejected as
   the default because it drops tags and history (`lab-02`, AG 8.x release notes) and still doesn't copy
   issues; it stays documented for members who want a private copy.
6. **Issue numbers collide across courses** (#12 = archive / search / pin; #14 = search / PATCH). Each
   course has its own ordered list in `scripts/lab-issues.mjs`; bodies refer to other issues by title.
7. **Different "five seeded bugs" per course.** All 14 bugs live on `main`; each course's list labels
   its five as `bug-bash`. Overlapping root causes (S4/S8) are never both in one course's bug bash.
8. **"Fails only in CI" vs "merge when CI is green" in Module 4** (CC 032, AG 035, CU 035, OC 036 run
   before the bug bash). The PR job `test` is green on `main`; the UTC job runs only after merges, nightly
   and via `gh workflow run ci.yml --ref <branch>`. The local suite pins `TZ=Europe/Berlin` unless `TZ` is
   set, which is exactly the "works on my machine" mask.
9. **Flaky test (CC 062, 068) vs green `npm test` for everyone.** Not shipped; a 1-in-5 failure would
   break first-run checks in every course. `instructor/README.md` has a drop-in flaky sort test (fails
   about 1 run in 4-5, measured).
10. **Messy start vs a setup README.** The user-facing setup docs live on `main`; the raw state (one-line
    README, broken root test, DB-dependent tests) is tag `lab-02`.
11. **Date helper names** (`utils/formatDate.js` CX, `utils/date.js` AG/HA, `format.js` OC 011, HA 065
    "create formatDate.js"). `formatDate.js` holds the code and the seeded bug; `date.js` re-exports it.
12. **Empty title: 500 (CC, OC) vs "succeeds" (AG 12.6).** It returns 500; AG members file the issue
    themselves, so only the symptom wording differs.
13. **Deleting: "returns 500" (CC 002) vs "says deleted when missing" (AG #30).** Both are true: shared notes
    fail on a foreign key, missing notes return `{ deleted: true }`.
14. **`GET` missing note (HA 080) vs HA's Module 5 bug bash.** Kept out of HA's bug bash (issue #21, `bug`)
    so it's still there for the Telegram lab.
15. **Jest (CC "Jest-style", HA 021 "server tests use Jest") vs Vitest (HA 018).** Vitest everywhere, with the
    Jest-compatible `describe/it/expect` API.
16. **`docs/` "doesn't exist" (CX 015) vs `docs/specs/search.md` (CC 027) and `docs/mockups/archive.png`
    (CX 029).** `docs/` holds only the spec and mockups; no architecture or convention docs. HA's thin
    issue #12 doesn't link the spec, so the "interview me" exercise still works.
17. **Notes owned by users (OC 033 041).** Those lessons list "another user's note" as an example unhappy
    path, nothing more. Notes have no owner; the half-built `users`/`note_shares` tables exist for S2 and
    the onboarding labs.
18. **Prompt-injection issue HA #9** is a quiz scenario only and is not seeded (we never ship an issue
    that tells an agent to run something). HA #30/#31 are code-review examples about the member's own
    PATCH route, also not seeded.
19. **Instructor answer key in a public repo.** Agents read everything, so `instructor/` must not be in
    the copy members fork (see `instructor/README.md`).

## Lesson edits still needed

The repo can't satisfy these as written; small wording changes fix them.

| Course | Lesson | Change |
|---|---|---|
| All | Start here / Module 1 | Pin the repo URL; add `npm run setup -- --course <name>` and `npm run lab:issues -- --course <name>` after `npm install` |
| CC | 058 | `server/notes.db` → `data/notes.db` (or "the path in `.env`") |
| CU | 057 | `server/notes.db` → `data/notes.db` |
| CC | 062, 068 | Flaky test is a hypothetical example ("if you have a flaky test…"), or add the instructor snippet live |
| CC | 102 | "Tailwind tokens" → "the CSS variables in `web/src/theme.css`" |
| AG | 7.1, 7.6, 7.7 | #31 is red in the `test-utc` job on `main` (`gh run list --branch main`), not in `gh pr checks`; to check a fix: `gh workflow run ci.yml --ref bug-bash` |
| CX | 035, 041 | Same note for #24 (`gh run view --log-failed` works as written) |
| AG | 12.6 | Empty title returns 500, not "succeeds" |
| AG | 3.1 | "No README" → "only a one-line README" when starting from `lab-02` |
| HA | 010, 014, 031, 072 | `web/src/NoteEditor.jsx` → `web/src/components/NoteEditor.jsx` |
| HA | 021 | "server tests use Jest" → Vitest |
| HA | 065 | `formatDate.js` already exists: extend it instead of creating it |
| HA | 016, 020 | Mention the fallback `git tag lab-02 $(git rev-list --max-parents=0 HEAD)` |
| OC | Start here, 015, 078 | `npm install --prefix server` / `--prefix web` → one root `npm install` (workspaces) |
| OC | 011 | `web/src/format.js` → `web/src/utils/formatDate.js` |
| OC | 061 | `server/app.js` → `server/server.js` |
| OC | 038, 042 | "line 41" is illustrative: the `.trim()` is on line 57 (`formatNote` is line 41) |
| OC | 054 | `server/__tests__/` / `web/src/List.test.js` → `server/test/` / `web/src/NoteCard.test.jsx` |
| CC, CX, HA, OC | video modules | "use your own clip, or make one with the commands in `samples/README.md`" |
