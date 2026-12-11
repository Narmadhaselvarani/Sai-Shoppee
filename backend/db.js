const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'General',
    price REAL DEFAULT 0,
    description TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const { count } = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (count === 0) {
  const insert = db.prepare(
    'INSERT INTO items (title, category, price, description) VALUES (?, ?, ?, ?)'
  );
  insert.run(
    'Brass Ganesha Idol',
    'Idols & Statues',
    1299,
    'Handcrafted pure brass Ganesha idol for home altar.'
  );
  insert.run(
    'Sandalwood Incense Sticks',
    'Pooja Essentials',
    199,
    'Natural Mysore sandalwood agarbatti pack of 50 sticks.'
  );
}

module.exports = db;
