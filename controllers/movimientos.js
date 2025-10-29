const { matchedData } = require('express-validator');
const { getMovimientosAll,
    getMovimientosById,
    postMovimientos,
    deleteMovimientosId,
    getMovimientoByName,
    getlistMovimientoWichPokemon,
    updateMovimientosId } = require('../model');
const { handleHttpError } = require('../utils/handleError');




const getMovimientos = async (req, res) => {
    try {
        const data = await getMovimientosAll();
        res.send({ data });
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_MOVIMIENTOS', 500)
    }
}

const getMovimientosId = async (req, res) => {
    try {
        const { id } = matchedData(req)
        const data = await getMovimientosById(id)
        res.send({ data })
    } catch (err) {
        handleHttpError(req, 'ERROR_GET_MOVIMIENTOS_ID', 500)
    }
}




const getMovimientosByName = async (req, res) => {
    try {
        const { nombre } = matchedData(req)
        const data = await getMovimientoByName(nombre)
        res.send({ data })
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_MOVIMIENTOS_BY_NAME', 500)
    }
}

const getListPokemonMovimiento = async (req, res) => {
    try {
        const { nombre } = matchedData(req)
        const data = await getlistMovimientoWichPokemon(nombre)
        res.send({ data })
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_LIST_POKEMON_MOVIMIENTO', 500)
    }
}

const createMovimientos = async (req, res) => {
    try {
        const {
            nombre, poder, tipo } = matchedData(req)

        const data = await postMovimientos({
            nombre, poder, tipo
        })

        res.json({ message: 'movimiento created successfully ' })
    } catch (err) {
        handleHttpError(res, 'ERROR_CREATE_MOVIMIENTOS', 500)
    }
}

const updateMovimientos = async (req, res) => {
    try {
        const dataMatched = matchedData(req);
        const { id, ...movimiento } = dataMatched;
        const data = await updateMovimientosId(id, movimiento);

        res.json({ message: 'movimiento updated successfully' })
    } catch (err) {
        handleHttpError(res, 'ERROR_UPDATE_MOVIMIENTOS', 500)
    }
}


const deleteMovimientos = async (req, res) => {
    try {
        const { id } = matchedData(req)
        const data = await deleteMovimientosId(id)
        res.json({ message: 'movimiento deleted successfully ' })
    } catch (err) {
        handleHttpError(res, 'ERROR_DELETE_MOVIMIENTOS', 500)
    }
}







module.exports = {
    getMovimientos,
    getMovimientosId,
    createMovimientos,
    updateMovimientos,
    deleteMovimientos,
    getMovimientosByName,
    getListPokemonMovimiento
}