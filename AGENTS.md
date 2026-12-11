## Commands
- Install: `npm install`
- Dev: `npm run dev` (API and web app; web on http://localhost:5173)
- Test: `npm test` (must pass before you say you're done)
- Lint: `npm run lint`

## Conventions
- React: function components, props destructured, one component per file.
- API: JSON everywhere; errors are `{ error: "message" }` with a 4xx/5xx status.
- Database access only through server/db.js.

## Gotchas
- Tests use a separate SQLite file; never point them at the dev database.
- web/dist/ is generated. Don't edit it.
- Don't add dependencies without asking.

## Done means
- `npm test` and `npm run lint` pass.
- New behavior has a test.
- Summarize what changed and anything you couldn't verify.
