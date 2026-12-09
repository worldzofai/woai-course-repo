// npm run db:reset: delete the database and rebuild it from migrations + sample notes.
import "../env.js";
import path from "node:path";
import { ROOT_DIR, databasePath, resetDatabase } from "../db.js";

const file = databasePath();
const count = resetDatabase(file);
console.log(`Reset ${path.relative(ROOT_DIR, file) || file}: ${count} sample notes`);
