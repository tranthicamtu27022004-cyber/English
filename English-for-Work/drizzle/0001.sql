CREATE TABLE IF NOT EXISTS learners (name TEXT PRIMARY KEY, salt TEXT, hash TEXT, session TEXT, expires INTEGER, progress TEXT DEFAULT '{}', last_ai INTEGER DEFAULT 0);
