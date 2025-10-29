const { getDb } = require('../../config/connecDb')


const getMovimientosAll = () => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.all('SELECT * FROM movimiento', [], (err, row) => {
            if (err) {
                reject(err);
            }
            resolve(row)
        });
    });
    return data;
}

const getMovimientosById = (id) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.get('SELECT * FROM movimiento WHERE id = ?', [id], (err, row) => {
            if (err) {
                reject(err);
            }
            resolve(row)
        })
    })
    return data
}

const getMovimientoByName = async (nombre) => {
    const db = getDb();

    const pokemon = await new Promise((resolve, reject) => {
        db.get('SELECT * FROM pokemon WHERE nombre = ?', [nombre], (err, row) => {
            if (err) return reject(err);
            resolve(row);
        });
    });

    if (!pokemon) {
        return [];
    }


    const listMovimientos = await new Promise((resolve, reject) => {
        db.all('SELECT * FROM movimiento WHERE tipo = ?', [pokemon.tipo], (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });

    return listMovimientos;
}

const postMovimientos = (movimientos) => {
    const db = getDb();
    const {
        nombre,
        poder,
        tipo
    } = movimientos;

    const data = new Promise((resolve, reject) => {
        db.run('INSERT INTO movimiento (nombre,poder,tipo) VALUES (?,?,?)', [nombre, poder, tipo], function (err) {
            if (err) {
                return reject(err)
            }
            resolve(this.lastID)
        })
    })
    return data;
}

const deleteMovimientosId = (id) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.run('DELETE FROM movimiento WHERE id = ?', [id], (err) => {
            if (err) {
                reject(err)
            };
            resolve()
        })
    })
    return data;
}

const updateMovimientosId = (id, movimiento) => {
    const fields = Object.keys(movimiento);
    const values = Object.values(movimiento);
    const db = getDb();
    const setClause = fields.map(field => `${field} = ?`).join(', ');

    return new Promise((resolve, reject) => {
        db.run(
            `UPDATE movimiento SET ${setClause} WHERE id = ?`,
            [...values, id],
            function (err) {
                if (err) return reject(err);
                resolve(this.changes);
            }
        );
    });
};



const getlistMovimientoWichPokemon = async (nombre) => {
    const db = getDb();
    const movimiento = await new Promise((resolve, reject) => {
        db.get('SELECT * FROM movimiento WHERE nombre = ?', [nombre], (err, row) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(row)
        })
    });
    if (!movimiento) {
        return []
    }

    const listPokemon = await new Promise((resolve, reject) => {
        db.all('SELECT p.* FROM pokemon p JOIN pokemon_movimiento pm ON p.id = pm.pokemon_id JOIN movimiento m ON pm.movimiento_id = m.id WHERE m.nombre =?', [movimiento.nombre], (err, row) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(row)
        })
    })

    return listPokemon;
}


module.exports = { getMovimientosAll, getMovimientosById, postMovimientos, deleteMovimientosId, updateMovimientosId, getMovimientoByName, getlistMovimientoWichPokemon }
