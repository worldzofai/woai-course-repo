-- Comma-separated tag slugs, e.g. "work,planning".
-- Notes created before this migration keep tags = NULL.
ALTER TABLE notes ADD COLUMN tags TEXT;
