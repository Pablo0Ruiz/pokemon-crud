const { getDb } = require('../../config/connecDb')


const addMovimientoPokemon = (idPokemon, idMovimiento, slot) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.run('INSERT INTO pokemon_movimiento (pokemon_id,movimiento_id,slot) VALUES (?,?,?)', [idPokemon, idMovimiento, slot], function(err) {
            if (err) {
                reject(err);
                return;
            }
            resolve(this.lastID);
        });
    });
    return data;
}

const deleteMovimientoPokemon = (idPokemon, idMovimiento, slot) => {
    const db = getDb();
    const data = new Promise((resolve, reject) => {
        db.run('DELETE FROM pokemon_movimiento WHERE pokemon_id = ? AND movimiento_id = ? AND slot = ?', [idPokemon, idMovimiento, slot], (err) => {
            if (err) {
                reject(err);
                return;
            }
            resolve()
        })
    })
    return data;
}




module.exports = { 
    addMovimientoPokemon, 
    deleteMovimientoPokemon 
} 