const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "pedidos.db");

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
CREATE TABLE IF NOT EXISTS pedidos (
id INTEGER PRIMARY KEY AUTOINCREMENT,
nome TEXT,
telefone TEXT,
endereco TEXT,
pagamento TEXT,
obs TEXT,
itens TEXT,
total REAL
)
`);
});

module.exports = db;
