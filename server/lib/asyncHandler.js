// Wraps a route handler so a thrown error or rejected promise reaches the error handler.
// From the Express 4 days. Express 5 forwards rejected promises by itself, but the
// notes routes still use this, so new note routes should too.
export function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
