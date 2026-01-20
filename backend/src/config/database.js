const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "..", "../assessment1_hr_lifecycle.db");

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Failed to connect to SQLite", err);
    } else {
        console.log("Connected to provided SQLite DB");
    }
});

module.exports = db;
