# Server (Express API)

- Routes live in server/routes/, one file per resource. Mount them in server/server.js.
- Every route returns JSON. Errors use `{ error: "message" }` with a 4xx or 5xx status.
- Database access only through helpers in server/db.js. No SQL in route files.
- Run the server tests with `npm test`.
