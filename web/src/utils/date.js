// Date helpers for the web app. formatDate lives in its own file (it has tests);
// import it from here or from ./formatDate.js.
export { formatDate } from "./formatDate.js";

// True when the timestamp falls on the same calendar day as `now`, in local time.
export function isToday(value, now = new Date()) {
  if (!value) return false;
  const date = new Date(value);
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}
