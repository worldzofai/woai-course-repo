// Helpers for the v1 API (routes in the old api.js). Nothing calls these since the Express rewrite.

function paginate(items, page, perPage) {
  page = page || 1;
  perPage = perPage || 10;
  var start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

function formatNote(note) {
  return {
    id: note.id,
    title: note.title || "(untitled)",
    text: note.body,
    tags: note.tags ? note.tags.split(" ") : [],
    date: formatDate(note.created_at || note.created),
  };
}

function formatDate(value) {
  var d = new Date(value);
  return d.getMonth() + 1 + "/" + d.getDate() + "/" + d.getFullYear();
}

function validateNote(body) {
  if (!body.title) return "title missing";
  if (body.title.length > 200) return "title too long";
  return null;
}

module.exports = {
  paginate: paginate,
  formatNote: formatNote,
  formatDate: formatDate,
  validateNote: validateNote,
};
