const sqlite3 = require('sqlite3');
const path = require('path');

let db = null;

const connectDb = () => {
  if (db) {
    return db;
  }

  const isTest = process.env.NODE_ENV === 'test'
  const target = isTest ? ':memory:' : path.resolve(__dirname, '../model/pokemon.db')

  db = new sqlite3.Database(target, (err) => {
    if (err) {
      return console.error(err.message);
    }
    console.log(`Conectado a la base de datos${isTest ? ' (memoria - tests)' : ''}.`);
  });

  db.run('PRAGMA foreign_keys = ON');

  db.run(`CREATE TABLE IF NOT EXISTS movimiento (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    poder INTEGER NOT NULL CHECK (poder >= 0),
    tipo TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS pokemon (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    nivel INTEGER NOT NULL CHECK (nivel BETWEEN 1 AND 100),
    tipo TEXT NOT NULL,
    ps_actuales INTEGER NOT NULL CHECK (ps_actuales >= 0 AND ps_actuales <= ps_totales),
    ps_totales INTEGER NOT NULL CHECK (ps_totales > 0),
    ataque_base INTEGER NOT NULL CHECK (ataque_base >= 0),
    defensa_base INTEGER NOT NULL CHECK (defensa_base >= 0),
    atq_esp_base INTEGER NOT NULL CHECK (atq_esp_base >= 0),
    def_esp_base INTEGER NOT NULL CHECK (def_esp_base >= 0),
    velocidad_base INTEGER NOT NULL CHECK (velocidad_base >= 0)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS pokemon_movimiento (
    pokemon_id INTEGER NOT NULL,
    movimiento_id INTEGER NOT NULL,
    slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 4),
    PRIMARY KEY (pokemon_id, slot),
    UNIQUE (pokemon_id, movimiento_id),
    FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE,
    FOREIGN KEY (movimiento_id) REFERENCES movimiento(id) ON DELETE RESTRICT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS combate (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pokemon1_id INTEGER NOT NULL,
  pokemon2_id INTEGER NOT NULL,
  ps1_actuales INTEGER NOT NULL,
  ps2_actuales INTEGER NOT NULL,
  estado TEXT NOT NULL DEFAULT 'en progreso',
  ganador_id INTEGER,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pokemon1_id) REFERENCES pokemon(id) ON DELETE RESTRICT,
  FOREIGN KEY (pokemon2_id) REFERENCES pokemon(id) ON DELETE RESTRICT,
  FOREIGN KEY (ganador_id) REFERENCES pokemon(id) ON DELETE SET NULL
)`);


  return db;
}

const getDb = () => {
  if (!db) {
    throw new Error('Database not connected. Call connectDb() first')
  }

  return db;
}

const closeDb = () => new Promise((resolve, reject) => {
  if (!db) return resolve();
  db.close((err) => {
    if (err) return reject(err);
    db = null;
    resolve();
  });
});

module.exports = { connectDb, getDb, closeDb };