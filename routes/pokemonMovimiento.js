const express = require('express')
const { movimientoPokemonAdd,movimientoPokemonDelete } = require('../controllers/pokemonMovimiento')
const { validatorMovimientoPokemon } = require('../validators/pokemonMovimiento')
const router = express.Router()

/**
 * @openapi
 * /api/pokemonMovimiento/{id}:
 *   put:
 *     tags:
 *       - PokemonMovimiento
 *     summary: Agregar movimiento a Pokémon
 *     description: Agrega un movimiento a un Pokémon específico
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del Pokémon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               movimientoId:
 *                 type: string
 *                 description: ID del movimiento que se va a agregar
 *     responses:
 *       '200':
 *         description: Movimiento agregado correctamente
 *       '400':
 *         description: Error de validación
 */
router.put("/:id", validatorMovimientoPokemon, movimientoPokemonAdd)

/**
 * @openapi
 * /api/pokemonMovimiento/{id}:
 *   delete:
 *     tags:
 *       - PokemonMovimiento
 *     summary: Eliminar movimiento de Pokémon
 *     description: Elimina un movimiento de un Pokémon específico
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del Pokémon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               movimientoId:
 *                 type: string
 *                 description: ID del movimiento que se va a eliminar
 *     responses:
 *       '200':
 *         description: Movimiento eliminado correctamente
 *       '400':
 *         description: Error de validación
 */
router.delete("/:id", validatorMovimientoPokemon, movimientoPokemonDelete)

module.exports = router;