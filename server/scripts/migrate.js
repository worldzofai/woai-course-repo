// npm run migrate: apply any new files in server/migrations/ to the database.
import "../env.js";
import path from "node:path";
import { ROOT_DIR, databasePath, openDatabase, migrate } from "../db.js";

const file = databasePath();
const db = openDatabase(file);
const ran = migrate(db);
db.close();

const where = path.relative(ROOT_DIR, file) || file;
console.log(ran.length ? `Applied ${ran.join(", ")} to ${where}` : `${where} is up to date`);
