const { matchedData } = require('express-validator');
const { getAll, getById, postPokemon, deletePokemonId, updatePokemonId } = require('../model');
const { handleHttpError } = require('../utils/handleError');




const getPokemons = async (req, res) => {
    try {
        const data = await getAll();
        res.send({ data });
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_POKEMONS', 500)
    }
}

const getPokemonId = async (req, res) => {
    try {
        const { id } = matchedData(req)
        const data = await getById(id)
        res.send({ data })
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_POKEMON_ID', 500)
    }
}
const createPokemon = async (req, res) => {
    try {
        const {
            nombre, nivel,
            tipo, ps_actuales,
            ps_totales, ataque_base,
            defensa_base, atq_esp_base,
            def_esp_base, velocidad_base } = matchedData(req)

        const data = await postPokemon({
            nombre, nivel,
            tipo, ps_actuales,
            ps_totales, ataque_base,
            defensa_base, atq_esp_base,
            def_esp_base, velocidad_base
        })

        res.json({ message: 'pokemon created successfully ' })
    } catch (err) {
        handleHttpError(res, 'ERROR_CREATE_POKEMON', 500)
    }
}

const deletePokemon = async (req, res) => {
    try {
        const { id } = matchedData(req)
        const data = await deletePokemonId(id)
        res.json({ message: 'pokemon deleted successfully ' })
    } catch (err) {
        handleHttpError(res, 'ERROR_DELETE_POKEMON', 500)
    }
}


const updatePokemon = async (req, res) => {
    try {
        const { id, ...pokemon } = matchedData(req);
        const data = await updatePokemonId(id, pokemon);

        res.json({ message: 'pokemon updated successfully' })
    } catch (err) {
        handleHttpError(res, 'ERROR_UPDATE_POKEMON', 500)
    }
}




module.exports = {
    getPokemons,
    getPokemonId,
    createPokemon,
    deletePokemon,
    updatePokemon,
}