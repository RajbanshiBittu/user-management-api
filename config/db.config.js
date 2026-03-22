import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./users.db", (err) => {
    if (err) console.error(err.message);
    else console.log("Database connected successfully");
});

db.run(
    `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        age INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
);

export default db;