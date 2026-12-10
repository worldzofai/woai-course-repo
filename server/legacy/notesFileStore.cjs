// Notes storage from before the move to SQLite (v0.x). Kept "just in case".
var fs = require("fs");
var path = require("path");

var STORE = path.join(__dirname, "..", "..", "data", "notes.json");

function readAll(cb) {
  fs.readFile(STORE, "utf8", function (err, text) {
    if (err) {
      if (err.code === "ENOENT") return cb(null, []);
      return cb(err);
    }
    try {
      cb(null, JSON.parse(text));
    } catch (e) {
      cb(e);
    }
  });
}

function writeAll(notes, cb) {
  fs.writeFile(STORE, JSON.stringify(notes, null, 2), cb);
}

function getAll(cb) {
  readAll(cb);
}

function getById(id, cb) {
  readAll(function (err, notes) {
    if (err) return cb(err);
    var found = null;
    for (var i = 0; i < notes.length; i++) {
      if (notes[i].id == id) found = notes[i];
    }
    cb(null, found);
  });
}

function add(note, cb) {
  readAll(function (err, notes) {
    if (err) return cb(err);
    note.id = notes.length + 1;
    note.created = new Date().toString();
    notes.push(note);
    writeAll(notes, function (err2) {
      cb(err2, note);
    });
  });
}

function remove(id, cb) {
  readAll(function (err, notes) {
    if (err) return cb(err);
    writeAll(
      notes.filter(function (n) {
        return n.id != id;
      }),
      cb
    );
  });
}

module.exports = { getAll: getAll, getById: getById, add: add, remove: remove };
