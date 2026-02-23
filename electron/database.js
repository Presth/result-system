const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const dbPath = path.join(__dirname, "result_system.db");
const dbExists = fs.existsSync(dbPath);
const db = new sqlite3.Database(dbPath);

// create initial tables on first run
db.serialize(() => {
  db.run(`
    CREATE TABLE templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,  -- Auto-incrementing unique ID
    name TEXT NOT NULL,                    -- Template name
    content TEXT NOT NULL,                 -- Full template content (HTML/text)
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
    `);

  db.run(`
    CREATE TABLE slots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    template_id INTEGER NOT NULL,          -- Foreign key to template
    name TEXT NOT NULL,                    -- Slot name
    type TEXT NOT NULL,                    -- Slot type (e.g., text, image)
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (template_id) REFERENCES templates(id) ON DELETE CASCADE
);
    `);
});

module.exports = db;
