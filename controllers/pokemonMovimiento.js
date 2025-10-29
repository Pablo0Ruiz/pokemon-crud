const { matchedData } = require('express-validator');
const { addMovimientoPokemon, deleteMovimientoPokemon } = require('../model');
const { handleHttpError } = require('../utils/handleError');


const movimientoPokemonAdd = async (req, res) => {
    try {
        const { id, idMovimiento, slot } = matchedData(req);
        const data = await addMovimientoPokemon(id, idMovimiento, slot);

        res.json({ message: 'movimiento added successfully' })
    } catch (err) {
        handleHttpError(res, 'ERROR_MOVIMIENTO_POKEMON_ADD', 500)
    }
}

const movimientoPokemonDelete = async (req, res) => {
    try {
        const { id, idMovimiento, slot } = matchedData(req);
        const data = await deleteMovimientoPokemon(id, idMovimiento, slot);

        res.json({ message: 'movimiento deleted successfully' })
    } catch (err) {
        handleHttpError(res, 'ERROR_MOVIMIENTO_POKEMON_DELETE', 500)
    }
}

module.exports = { movimientoPokemonAdd, movimientoPokemonDelete }