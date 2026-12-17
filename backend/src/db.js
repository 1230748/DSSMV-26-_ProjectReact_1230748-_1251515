const Database = require('better-sqlite3');
const db = new Database('ngpp.db');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    game_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    description TEXT DEFAULT '',
    review_date TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS backlog (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    game_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    cover TEXT,
    status TEXT NOT NULL DEFAULT 'backlog',
    CHECK (status IN ('backlog','playing','completed','platinumed','dropped')),
    UNIQUE (user_id, game_id)
);
`);

const migrateBacklog = db.transaction(() => {
    db.exec(`
        CREATE TABLE backlog_new (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            game_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            cover TEXT,
            status TEXT NOT NULL DEFAULT 'backlog',
            CHECK (status IN ('backlog','playing','completed','platinumed','dropped')),
            UNIQUE (user_id, game_id)
        );

        INSERT INTO backlog_new (id, user_id, game_id, name, cover, status)
        SELECT id, user_id, game_id, name, cover, status
        FROM backlog;

        DROP TABLE backlog;

        ALTER TABLE backlog_new RENAME TO backlog;
    `);
});

migrateBacklog();

module.exports = db;