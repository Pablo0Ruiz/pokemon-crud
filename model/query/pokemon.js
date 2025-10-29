const { getDb } = require('../../config/connecDb')


const getAll = () => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.all('SELECT * FROM pokemon', [], (err, rowPokemon) => {
            if (err) {
                reject(err);
                return;
            }
            if (rowPokemon.length === 0) {
                resolve([]);
                return;
            }
            let query = 0;

            const pokemonMovimiento = rowPokemon.map((row) => ({
                ...row,
                movimientos: []
            }));

            rowPokemon.forEach((pokemon, index) => {
                db.all('SELECT a.id, a.nombre, a.poder, a.tipo, pm.slot FROM movimiento a JOIN pokemon_movimiento pm ON a.id = pm.movimiento_id WHERE pm.pokemon_id = ? ORDER BY pm.slot', [pokemon.id], (err, movimientos) => {
                    if (err) {
                        reject(err);
                        return;
                    }
                    pokemonMovimiento[index].movimientos = movimientos;
                    query++;
                    if (query === rowPokemon.length) {
                        resolve(pokemonMovimiento)
                    }
                })

            });

        });
    });
    return data;
}

const getByNombre = (nombre) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.get('SELECT * FROM pokemon WHERE nombre = ?', [nombre], (err, row) => {
            if (err) {
                reject(err);
                return;
            }
            if (!row) {
                resolve(null);
                return;
            }
            db.all('SELECT a.id, a.nombre, a.poder, a.tipo, pm.slot FROM movimiento a JOIN pokemon_movimiento pm ON a.id = pm.movimiento_id WHERE pm.pokemon_id = ? ORDER BY pm.slot', [row.id], (err, movimientos) => {
                if (err) {
                    reject(err);
                    return;
                }
                row.movimientos = movimientos;
                resolve(row);
            })
        })
    })
    return data;
}

const getById = (id) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.get('SELECT * FROM pokemon WHERE id = ?', [id], (err, row) => {
            if (err) {
                reject(err);
                return;
            }
            if(!row){
                resolve(null);
                return;
            }
            db.all ('SELECT a.id, a.nombre, a.poder, a.tipo, pm.slot FROM movimiento a JOIN pokemon_movimiento pm ON a.id = pm.movimiento_id WHERE pm.pokemon_id = ? ORDER BY pm.slot',[id],(err,movimientos)=>{
                if(err){
                    reject(err);
                    return;
                }
                row.movimientos = movimientos;
                resolve(row);
            })
        })
    })
    return data
}

const postPokemon = (pokemon) => {
    const db = getDb();
    const {
        nombre,
        nivel,
        tipo,
        ps_actuales,
        ps_totales,
        ataque_base,
        defensa_base,
        atq_esp_base,
        def_esp_base,
        velocidad_base,
    } = pokemon;

    const data = new Promise((resolve, reject) => {
        db.run('INSERT INTO pokemon (nombre,nivel,tipo,ps_actuales,ps_totales,ataque_base,defensa_base,atq_esp_base,def_esp_base,velocidad_base) VALUES (?,?,?,?,?,?,?,?,?,?)', [nombre, nivel, tipo, ps_actuales, ps_totales, ataque_base, defensa_base, atq_esp_base, def_esp_base, velocidad_base], function(err) {
            if (err) {
                reject(err)
                return;
            }
            resolve(this.lastID)
        })
    })
    return data;
}

const deletePokemonId = (id) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.run('DELETE FROM pokemon WHERE id = ?', [id], (err) => {
            if (err) {
                reject(err)
                return;
            };
            resolve()
        })
    })
    return data;
}


const updatePokemonId = async (id, pokemon) => {
    const fields = Object.keys(pokemon);
    const values = Object.values(pokemon);
    const db = getDb();
    const setClause = fields.map(field => `${field} = ?`).join(', ');

    return new Promise((resolve, reject) => {
        db.run(
            `UPDATE pokemon SET ${setClause} WHERE id = ?`,
            [...values, id],
            function(err){
                if (err) {
                    reject(err);
                    return;
                }
                resolve(this.changes);
            }
        );
    });
};




module.exports = { getAll, getById, getByNombre, postPokemon, deletePokemonId, updatePokemonId }