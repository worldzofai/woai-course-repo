# Spec: search notes

Status: ready to build. Tracked as the "Search notes (API)" and "Search box in the header (UI)" issues.

## Problem

People can't find old notes. The list only pages through notes newest first. `GET /api/notes?q=`
exists but only matches titles, is case-sensitive and breaks on some input, so the web app doesn't use it.

## API

`GET /api/notes/search?q=<text>`

| Case | Response |
|---|---|
| `q` matches title or body, ignoring case | `200` array of notes, newest first |
| `q` empty or missing | `200` all notes, newest first |
| No matches | `200 []` |

- Each item has the same shape as the items in `GET /api/notes` (`id`, `title`, `body`, `tags`, `created_at`, `updated_at`).
- `q` is matched literally: `don't`, `50%` and `a_b` find exactly that text. Use a `?` parameter, never string-built SQL.
- Follow the route style in `server/routes/notes.js` (`asyncHandler`, `{ "error": "..." }` errors). Register `/search` before `/:id`.

## UI

- A search box in the page header. Typing searches about 300 ms after the last keystroke.
- Clearing the box shows the normal paged list again.
- No matches: "No notes match "<query>"". API error: the same error style as the list.

## Out of scope

The note editor, highlighting matches, search history, and the old `?q=` filter on `GET /api/notes`
(it has its own bug reports; leave it as it is).

## Tests

One test per row of the API table, plus `don't` and `50%`, in `server/test/`. A component test for the
empty-results message in `web/src/`.
