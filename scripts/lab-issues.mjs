// The GitHub issues each course's labs expect, used by scripts/create-lab-issues.mjs
// and rendered into ISSUES.md (`node scripts/create-lab-issues.mjs --markdown > ISSUES.md`).
//
// GitHub forks and templates don't copy issues, so members create them on their own copy.
// Each course has its own ordered list: position 1 becomes issue #1, and so on, so the
// issue numbers the lessons mention (#12, #14, #21-#25, #27-#31, ...) line up on a fresh repo.
//
// Bodies describe symptoms only. Causes and fixes are in instructor/README.md.

export const LABELS = [
  { name: "good-first-lab", color: "0E8A16", description: "Small starter task for a first lab" },
  { name: "feature-sprint", color: "1D76DB", description: "Feature with acceptance criteria" },
  { name: "bug-bash", color: "D93F0B", description: "Bug for the bug-bash lab" },
  { name: "bug", color: "D73A4A", description: "Something isn't working" },
  { name: "enhancement", color: "A2EEEF", description: "New feature or request" },
  { name: "question", color: "D876E3", description: "Further information is requested" },
];

const sample = "(sample data from `npm run db:reset`)";

export const ISSUES = {
  // ---------------------------------------------------------------- good-first-lab
  "gfl-health": {
    title: "Add a health-check endpoint",
    labels: ["good-first-lab"],
    body: `Monitoring needs a cheap endpoint to call.

Add \`GET /api/health\` that returns \`{ "status": "ok", "version": "<version>" }\`.

**Acceptance criteria**
- Returns 200 with \`status\` and \`version\`
- \`version\` comes from the root \`package.json\`, not a hard-coded string
- A test in \`server/test/\` covers it

**Out of scope:** checking the database, authentication.`,
  },
  "gfl-footer": {
    title: "Footer shows © 2023",
    labels: ["good-first-lab"],
    body: `The footer still says "© 2023 Notes App".

**Acceptance criteria**
- The footer shows the current year, worked out when the page renders
- A test covers it (fake the date so the test doesn't break next January)`,
  },
  "gfl-count": {
    title: "Show the number of notes in the page header",
    labels: ["good-first-lab"],
    body: `I'd like to see how many notes I have without scrolling.

**Acceptance criteria**
- The header shows the total, e.g. "Notes (26)"
- The number comes from the API's \`total\`, not from the notes loaded so far
- It updates after creating or deleting a note`,
  },
  "gfl-title": {
    title: 'Browser tab just says "notes"',
    labels: ["good-first-lab"],
    body: `The page title (\`web/index.html\`) is lowercase "notes". Make it "Notes".`,
  },
  "gfl-empty": {
    title: "Show a message when there are no notes",
    labels: ["good-first-lab"],
    body: `With an empty database the page shows the form and then nothing.

**Acceptance criteria**
- When there are no notes, the list shows "No notes yet. Write your first one above."
- The message disappears as soon as a note exists`,
  },
  "gfl-loading": {
    title: "Show a loading state while notes load",
    labels: ["good-first-lab"],
    body: `On a slow connection the list is blank for a moment, which looks broken.

**Acceptance criteria**
- "Loading notes…" shows until the first page arrives
- Errors still show the existing error message`,
  },
  "gfl-confirm-delete": {
    title: "Ask before deleting a note",
    labels: ["good-first-lab"],
    body: `One mis-click deletes a note for good.

**Acceptance criteria**
- Clicking Delete asks "Delete this note?" first
- Cancel leaves the note alone`,
  },
  "gfl-today": {
    title: 'Show "Today" instead of the date for today\'s notes',
    labels: ["good-first-lab"],
    body: `Small touch: notes created today could say "Today" instead of the full date.
There's already an \`isToday\` helper in \`web/src/utils/date.js\`.`,
  },

  // ---------------------------------------------------------------- triage (no labels)
  "tri-dark": {
    title: "dark mode??",
    labels: [],
    body: `the app is really bright at night. any chance of a dark mode? i use it a lot after 10pm`,
  },
  "tri-export": {
    title: "How do I get my notes out?",
    labels: [],
    body: `Is there a way to export all my notes? CSV or Markdown would both be fine. I want a backup.`,
  },
  "tri-slow": {
    title: "list is slow",
    labels: [],
    body: `When I have a lot of notes the first load takes a while. Not sure if it's my machine or the app.`,
  },
  "tri-grocery": {
    title: "Search doesn't find my grocery note",
    labels: [],
    body: `\`GET /api/notes?q=gro\` returns \`[]\`, but I have a note called "Groceries". \`?q=Gro\` finds it.`,
  },
  "tri-users": {
    title: "What are the /api/users routes for?",
    labels: [],
    body: `I found \`GET /api/users\` and \`POST /api/users\` but nothing in the web app uses them. Can we delete them?`,
  },

  // ---------------------------------------------------------------- bugs (not bug-bash)
  "bug-limit": {
    title: "GET /api/notes?limit=abc returns 500",
    labels: ["bug"],
    body: `\`GET /api/notes?limit=abc\` returns 500 \`{"error":"Something went wrong"}\`.
\`limit=-5\` returns every note.

**Expected**
- An invalid or negative \`limit\` falls back to 20
- A \`limit\` above 100 is capped at 100`,
  },
  "bug-get-missing": {
    title: "GET /api/notes/:id returns 500 for a note that doesn't exist",
    labels: ["bug"],
    body: `\`GET /api/notes/9999\` returns 500 \`{"error":"Something went wrong"}\`.

**Expected:** 404 with \`{ "error": "not found" }\`, like \`PUT\` already does.`,
  },

  // ---------------------------------------------------------------- bug-bash
  "bb-empty-title": {
    title: "Creating a note without a title returns 500",
    labels: ["bug-bash"],
    body: `**Steps**
\`\`\`bash
curl -i -X POST http://localhost:3000/api/notes \\
  -H "Content-Type: application/json" -d '{"body":"no title"}'
\`\`\`

**Actual:** \`500 {"error":"Something went wrong"}\`. Same with \`{"title":""}\`.
**Expected:** 400 with a JSON error that says the title is required.

From \`logs/server.log\`:
\`\`\`
ERROR POST /api/notes TypeError: Cannot read properties of undefined (reading 'trim')
    at file:///.../server/routes/notes.js:57:34
    at file:///.../server/lib/asyncHandler.js:6:21
\`\`\``,
  },
  "bb-delete-shared": {
    title: "Deleting some notes returns 500",
    labels: ["bug-bash"],
    body: `Deleting "Kickoff meeting notes" ${sample} fails: the API returns 500 and the note stays.
Deleting a note I just created works fine.

From \`logs/server.log\`:
\`\`\`
ERROR DELETE /api/notes/2 Error: FOREIGN KEY constraint failed
    at file:///.../server/routes/notes.js:133:65
\`\`\``,
  },
  "bb-delete-missing": {
    title: "Deleting a note that doesn't exist says it was deleted",
    labels: ["bug-bash"],
    body: `\`DELETE /api/notes/9999\` returns \`200 {"deleted":true}\`, but there is no note 9999.

**Expected:** 404 with \`{ "error": "not found" }\`.`,
  },
  "bb-get-untagged": {
    title: "GET /api/notes/7 returns 500",
    labels: ["bug-bash"],
    body: `Opening note 7 ("Ideas for the team offsite") ${sample} fails. Other notes work.

\`\`\`
$ curl -i http://localhost:3000/api/notes/7
HTTP/1.1 500 Internal Server Error
{"error":"Something went wrong"}
\`\`\`

From \`logs/server.log\`:
\`\`\`
ERROR GET /api/notes/7 TypeError: Cannot read properties of null (reading 'split')
    at formatNote (file:///.../server/routes/notes.js:41:28)
\`\`\``,
  },
  "bb-pagination": {
    title: "Page 2 skips a note",
    labels: ["bug-bash"],
    body: `With the 26 sample notes, page 1 shows 20 notes and page 2 shows 5. One note never shows up
("Weekend hike"). In the web app, "Show more" never goes away.

\`\`\`
GET /api/notes?limit=20&page=1   -> 20 notes
GET /api/notes?limit=20&page=2   -> 5 notes, total: 26
\`\`\``,
  },
  "bb-search-quote": {
    title: "Searching for a word with an apostrophe returns 500",
    labels: ["bug-bash"],
    body: `\`GET /api/notes?q=don't\` returns 500. So does \`?q=it's\`. Searching \`?q=Groceries\` works.

From \`logs/server.log\`:
\`\`\`
ERROR GET /api/notes?q=don%27t Error: near "t": syntax error
\`\`\``,
  },
  "bb-search-null": {
    title: "Search crashes for some notes",
    labels: ["bug-bash"],
    body: `\`GET /api/notes?q=list\` returns 500, but \`?q=Sprint\` works. It seems to depend on which notes match.

From \`logs/server.log\`:
\`\`\`
ERROR GET /api/notes?q=list TypeError: Cannot read properties of null (reading 'split')
    at formatNote (file:///.../server/routes/notes.js:41:28)
    at Array.map (<anonymous>)
\`\`\``,
  },
  "bb-date-ci": {
    title: "Date test fails in CI but passes locally",
    labels: ["bug-bash"],
    body: `\`npm test\` passes on my machine, but the **test-utc** job in CI fails:

\`\`\`
FAIL  |web| src/utils/formatDate.test.js > formatDate > formats a timestamp as a short date
AssertionError: expected 'Feb 28, 2026' to be 'Mar 1, 2026'
\`\`\`

The test-utc job runs on pushes to \`main\`, every night, and on demand:
\`\`\`bash
gh run list --workflow ci.yml --branch main
gh run view <run-id> --log-failed
gh workflow run ci.yml --ref <your-branch>   # run it on your branch
\`\`\``,
  },
  "bb-double-save": {
    title: "Double-clicking Save creates two notes",
    labels: ["bug-bash"],
    body: `Sometimes I end up with two copies of a note. It happens when I double-click Save, more often
on a slow connection. I can't make it happen every time.`,
  },
  "bb-mobile-delete": {
    title: "Can't delete notes on a phone",
    labels: ["bug-bash"],
    body: `On my phone (390 px wide) there's no Delete button on the note cards. On a laptop it's there.`,
  },

  // ---------------------------------------------------------------- features
  "fs-search-api": {
    title: "Search notes (API)",
    labels: ["feature-sprint"],
    body: `People can't find old notes. Add a search endpoint. Spec: \`docs/specs/search.md\`.

**Acceptance criteria**
1. \`GET /api/notes/search?q=<text>\` returns notes whose title **or** body contains the text, ignoring case
2. An empty or missing \`q\` returns all notes
3. Results are newest first, in the same JSON shape as \`GET /api/notes\` items
4. Text like \`don't\` or \`50%\` is matched literally (parameterized query, no string-built SQL)
5. Tests in \`server/test/\` cover each criterion

**Out of scope:** the editor, the UI (separate issue), and the old \`?q=\` filter on \`GET /api/notes\` (leave it alone; it has its own bug reports).`,
  },
  "fs-search-api-title": {
    title: "Search notes by title (API)",
    labels: ["feature-sprint"],
    body: `Add a search endpoint the header search box can call.

**Acceptance criteria**
1. \`GET /api/notes/search?q=<text>\` returns notes whose **title** contains the text, ignoring case
2. Results are newest first, in the same JSON shape as \`GET /api/notes\` items
3. An empty \`q\` returns 400 with \`{ "error": "..." }\`; so does a \`q\` longer than 100 characters
4. Uses a parameterized query (\`db.prepare()\` with \`?\`)

**Out of scope:** searching the body, the UI (separate issue), and the old \`?q=\` filter on \`GET /api/notes\` (leave it alone; it has its own bug reports).`,
  },
  "fs-search-ui": {
    title: "Search box in the header (UI)",
    labels: ["feature-sprint"],
    body: `Add a search box to the page header that uses the search API (build the API issue first).

**Acceptance criteria**
1. Typing filters the list through the search API, about 300 ms after the last keystroke
2. Clearing the box shows the normal list again
3. No matches shows "No notes match \\"<query>\\""
4. An API error shows a message instead of an empty list
5. Works at 390 px and 1280 px wide

**Out of scope:** highlighting matches, search history.`,
  },
  "hermes-search-thin": {
    title: "Add search",
    labels: ["feature-sprint"],
    body: `We need search. Users keep asking for it.`,
    comments: [
      `Priya (maintainer): Should be case-insensitive. Nobody types "Groceries" with a capital G.`,
      `Marco (maintainer): I'd keep it case-sensitive. Exact matches are more predictable and the query is simpler.`,
      `Priya (maintainer): Acceptance criteria as I see them:
1. \`GET /api/notes/search?q=\` matches title and body
2. Empty \`q\` returns all notes
3. Results newest first

Marco, can we settle case sensitivity before anyone starts?`,
    ],
  },
  "fs-edit-title": {
    title: "PATCH /api/notes/:id to edit a note's title",
    labels: ["feature-sprint"],
    body: `Renaming a note shouldn't need the whole note in a PUT.

**Acceptance criteria**
1. \`PATCH /api/notes/:id\` with \`{ "title": "..." }\` changes the title and \`updated_at\`, nothing else
2. A missing or blank title returns 400 with \`{ "error": "..." }\`
3. A note that doesn't exist returns 404 with \`{ "error": "not found" }\`
4. Returns the updated note

**Out of scope:** editing the body or tags, UI.`,
  },
  "fs-archive-api": {
    title: "Archive notes (API)",
    labels: ["feature-sprint"],
    body: `Let people hide notes they're done with, without deleting them.

**Acceptance criteria**
- AC1 \`PATCH /api/notes/:id/archive\` with \`{ archived: true|false }\`
- AC2 \`GET /api/notes\` hides archived notes by default
- AC3 \`GET /api/notes?archived=true\` lists only archived notes
- AC4 404 with a JSON error for a missing note

Needs a new migration (don't edit the old ones).

**Out of scope:** the UI (separate issue), deleting archived notes.`,
  },
  "fs-archive-ui": {
    title: "Archive notes (UI)",
    labels: ["feature-sprint"],
    body: `Build the archive UI on top of the archive API. Mockup: \`docs/mockups/archive.png\`.

**Acceptance criteria**
- Each note card has an Archive button; archived notes leave the list
- A "Show archived" toggle lists archived notes, each with an Unarchive button
- Works at phone width

**Out of scope:** bulk archive, keyboard shortcuts.`,
  },
  "fs-archive-thread": {
    title: "Archive notes",
    labels: ["feature-sprint"],
    body: `Let people hide notes they're done with, without deleting them.

**Acceptance criteria**
1. \`PATCH /api/notes/:id/archive\` with \`{ "archived": true }\` or \`false\`
2. \`GET /api/notes\` hides archived notes unless \`?archived=true\`
3. Archiving a note that doesn't exist returns 404`,
    comments: [
      `Marco (maintainer): Should archived notes still show up in search? I'd say no.`,
      `Priya (maintainer): Agree, but that's a follow-up issue, not this one.`,
      `Sam: Could we call it "hide" instead of "archive"? Archive sounds permanent.`,
      `Priya (maintainer): Keeping "archive". Gmail trained everyone.`,
      `Marco (maintainer): One more: please add the column in a new migration, don't touch 001-003.`,
      `Sam: Also, can archived notes be deleted? Asking for the UI later.`,
      `Priya (maintainer): Yes, delete works the same. Not part of this issue though.`,
    ],
  },
  "fs-pin": {
    title: "Pin notes to the top",
    labels: ["feature-sprint"],
    body: `Users want important notes to stay at the top of the list.

Acceptance criteria
- A note can be pinned and unpinned from the list
- Pinned notes are listed first, newest first within each group
- The API rejects a non-boolean \`pinned\` value with 400

Out of scope: drag-to-reorder, pin limits`,
  },
  "fs-csv-export": {
    title: "Export notes as CSV",
    labels: ["enhancement"],
    body: `Add \`GET /api/notes/export.csv\` that downloads every note as CSV
(id, title, body, tags, created_at). Commas, quotes and newlines in notes must survive.`,
  },
  "fs-dark-mode": {
    title: "Dark mode toggle",
    labels: ["enhancement"],
    body: `A light/dark toggle in the header that remembers the choice. Use the CSS variables in
\`web/src/theme.css\`; default to the system setting.`,
  },
  "fs-tag-filter": {
    title: "Filter the list by tag",
    labels: ["enhancement"],
    body: `Clicking a tag on a note card should show only notes with that tag, with a way to clear the
filter. \`GET /api/tags\` already lists the tags.`,
  },
  "fs-sort-title": {
    title: "Sort notes by title",
    labels: ["enhancement"],
    body: `Support \`GET /api/notes?sort=title\` (A to Z, ignoring case). The default stays newest first.`,
  },
  "enh-accents": {
    title: "Search should ignore accents (café / cafe)",
    labels: ["enhancement"],
    body: `Searching for "cafe" doesn't find "Café meetup with Ana". Accents should be ignored.`,
  },
};

// Position in the list = issue number on a fresh repo.
const STARTERS = ["gfl-health", "gfl-footer", "gfl-count", "gfl-title", "gfl-empty"];
const TRIAGE = ["tri-dark", "tri-export", "tri-slow"];

export const COURSE_ISSUES = {
  "claude-code": [
    ...STARTERS, // 1-5
    ...TRIAGE, // 6-8
    "bb-empty-title", // 9
    "bb-delete-shared", // 10
    "bb-search-null", // 11
    "bb-pagination", // 12
    "bb-date-ci", // 13
    "fs-search-api", // 14 (lessons 027, 033)
    "fs-search-ui", // 15
    "bug-limit", // 16 (lab 072)
    "tri-grocery", // 17
  ],
  cursor: [
    ...STARTERS,
    ...TRIAGE,
    "bb-empty-title", // 9  (has a stack trace)
    "bb-date-ci", // 10 (fails only in CI)
    "bb-double-save", // 11 (intermittent)
    "bb-pagination", // 12
    "bb-search-quote", // 13
    "fs-search-api", // 14
    "fs-search-ui", // 15
    "bug-limit", // 16
    "tri-grocery", // 17
    "fs-pin", // 18
  ],
  codex: [
    ...STARTERS,
    ...TRIAGE,
    "bug-limit", // 9
    "enh-accents", // 10
    "fs-csv-export", // 11
    "fs-archive-api", // 12 (lessons 028, 033)
    "fs-archive-ui", // 13
    "fs-search-api", // 14
    "fs-search-ui", // 15
    "fs-dark-mode", // 16
    "fs-sort-title", // 17
    "tri-grocery", // 18
    "fs-pin", // 19
    "fs-edit-title", // 20
    "bb-get-untagged", // 21
    "bb-pagination", // 22
    "bb-search-quote", // 23
    "bb-date-ci", // 24
    "bb-double-save", // 25
  ],
  "hermes-agent": [
    ...STARTERS,
    ...TRIAGE,
    "bug-limit", // 9
    "fs-dark-mode", // 10
    "fs-csv-export", // 11
    "hermes-search-thin", // 12 (lessons 030, 033)
    "fs-search-ui", // 13
    "fs-edit-title", // 14 (lesson 034)
    "bb-empty-title", // 15
    "bb-delete-shared", // 16
    "bb-pagination", // 17
    "bb-search-quote", // 18
    "bb-date-ci", // 19
    "fs-archive-thread", // 20 (lesson 037)
    "bug-get-missing", // 21 (lesson 080, fix/missing-note-404)
  ],
  antigravity: [
    ...STARTERS,
    ...TRIAGE,
    "bug-limit", // 9
    "fs-csv-export", // 10
    "fs-dark-mode", // 11
    "fs-pin", // 12 (lesson 5.1)
    "fs-edit-title", // 13
    "fs-search-api-title", // 14 (lesson 5.6)
    "fs-search-ui", // 15 (lesson 5.6)
    "fs-archive-api", // 16
    "fs-archive-ui", // 17
    "fs-tag-filter", // 18
    "fs-sort-title", // 19
    "enh-accents", // 20
    "tri-grocery", // 21
    "bug-get-missing", // 22
    "gfl-loading", // 23
    "gfl-confirm-delete", // 24
    "gfl-today", // 25
    "tri-users", // 26
    "bb-search-null", // 27 (Module 7)
    "bb-search-quote", // 28
    "bb-mobile-delete", // 29
    "bb-delete-missing", // 30
    "bb-date-ci", // 31
  ],
  opencode: [
    ...STARTERS,
    ...TRIAGE,
    "bb-empty-title", // 9  (lesson 038's stack trace)
    "bb-delete-shared", // 10
    "bb-search-quote", // 11
    "bb-pagination", // 12
    "bb-date-ci", // 13 (fails only in CI)
    "fs-search-api", // 14 (lesson 031)
    "fs-search-ui", // 15
    "bug-limit", // 16
    "tri-grocery", // 17
    "fs-sort-title", // 18
    "fs-csv-export", // 19
  ],
};
