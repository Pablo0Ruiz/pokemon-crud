const { matchedData } = require('express-validator');
const { createCombates, updateCombates, getCombateById, getListCombatesAll } = require('../model')
const { getById, getByNombre } = require('../model')
const { realizarTurno } = require('../utils/combate');
const { handleHttpError } = require('../utils/handleError');

const getCombates = async (req, res) => {
    try {
        const combates = await getListCombatesAll()
        res.json(combates)
    } catch (err) {
        handleHttpError(res, 'ERROR_GET_COMBATES', 500)

    }
}


const createCombate = async (req, res) => {
    try {
        const { oponente1, oponente2 } = matchedData(req)

        const p1 = await getByNombre(oponente1)
        const p2 = await getByNombre(oponente2)
        if (!p1 || !p2) {
            return res.status(404).json({ message: 'Oponente not found' })
        }

        const combate = await createCombates(p1.id, p2.id)

        res.json({
            message: 'create combate successfully',
            id: combate.id,
            vidaOponente1: combate.ps1_actuales,
            vidaOponente2: combate.ps2_actuales,
            estado: combate.estado,
        })
    } catch (err) {
        handleHttpError(res, 'ERROR_CREATE_COMBATE', 500)
    }
}


const updateCombate = async (req, res) => {
    try {
        const { id, ataque1, ataque2 } = matchedData(req)
        const combate = await getCombateById(id)
        if (!combate) return res.status(404).json({ message: 'Combate not found' })
        if (combate.estado === 'finalizado' || combate.estado === 'empate') {
            return res.status(400).json({ message: 'El combate ya no recibe mas turnos', estado: combate.estado })
        }

        const p1 = await getById(combate.pokemon1_id)
        const p2 = await getById(combate.pokemon2_id)
        if (!p1 || !p2) return res.status(404).json({ message: 'Oponente not found' })

        let result
        try {
            result = realizarTurno(combate, p1, p2, ataque1, ataque2)
        } catch (e) {
            return res.status(400).json({ message: e.message })
        }

        const actualizado = await updateCombates(id, {
            ps1_actuales: result.ps1,
            ps2_actuales: result.ps2,
            estado: result.estado,
            ganador_id: result.ganador_id
        })

        res.json({
            message: 'update combate successfully',
            id: actualizado.id,
            vidaOponente1: actualizado.ps1_actuales,
            vidaOponente2: actualizado.ps2_actuales,
            estado: actualizado.estado,
            ataques: result.ataques
        })
    } catch (err) {
        handleHttpError(res, 'ERROR_UPDATE_COMBATE', 500)
    }
}


module.exports = {
    createCombate,
    updateCombate,
    getCombates
}