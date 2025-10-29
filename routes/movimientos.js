const express = require('express')
const { getMovimientos,
    getMovimientosId,
    createMovimientos,
    updateMovimientos,
    getListPokemonMovimiento,
    getMovimientosByName,
    deleteMovimientos } = require('../controllers/movimientos')
const { validatorCreateMovimiento, validatorGetMovimiento, validatorGetMovimientosByNombre,validatorCreateMovimientoUpdate } = require('../validators/movimientos')
const router = express.Router()


/**
 * @openapi
 * /api/movimientos:
 *   get:
 *     tags:
 *       - Movimientos
 *     summary: Listar movimientos
 *     description: Obtiene todos los movimientos
 *     responses:
 *       '200':
 *         description: Lista de movimientos
 */
router.get('/', getMovimientos)

/**
 * @openapi
 * /api/movimientos/list-pokemon-wich-movimiento:
 *   get:
 *     tags:
 *       - Movimientos
 *     summary: Listar pokemons que tienen un movimiento por nombre
 *     parameters:
 *       - in: query
 *         name: nombre
 *         required: true
 *         schema:
 *           type: string
 *         description: Nombre del movimiento
 *     responses:
 *       '200':
 *         description: Lista de pokemons
 */

router.get('/list-pokemon-wich-movimiento',validatorGetMovimientosByNombre,getListPokemonMovimiento)

/**
 * @openapi
 * /api/movimientos/list-movimientos:
 *   get:
 *     tags:
 *       - Movimientos
 *     summary: Listar movimientos por nombre
 *     parameters:
 *       - in: query
 *         name: nombre
 *         required: true
 *         schema:
 *           type: string
 *         description: Nombre del movimiento
 *     responses:
 *       '200':
 *         description: Lista de movimientos
 */
router.get('/list-movimientos', validatorGetMovimientosByNombre, getMovimientosByName)

/**
 * @openapi
 * /api/movimientos/{id}:
 *   get:
 *     tags:
 *       - Movimientos
 *     summary: Obtener movimiento por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del movimiento
 *     responses:
 *       '200':
 *         description: Movimiento encontrado
 */
router.get('/:id', validatorGetMovimiento, getMovimientosId)

/**
 * @openapi
 * /api/movimientos:
 *   post:
 *     tags:
 *       - Movimientos
 *     summary: Crear movimiento
 *     description: Crea un nuevo movimiento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/movimiento'
 *     responses:
 *       '200':
 *         description: Movimiento creado
 *       '400':
 *         description: Error de validación
 */
router.post("/", validatorCreateMovimiento, createMovimientos)


/**
 * @openapi
 * /api/movimientos/{id}:
 *   put:
 *     tags:
 *       - Movimientos
 *     summary: Actualizar movimiento
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del movimiento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/movimiento'
 *     responses:
 *       '200':
 *         description: Movimiento actualizado
 *       '400':
 *         description: Error de validación
 */
router.put("/:id", validatorGetMovimiento, validatorCreateMovimientoUpdate, updateMovimientos)

/**
 * @openapi
 * /api/movimientos/{id}:
 *   delete:
 *     tags:
 *       - Movimientos
 *     summary: Eliminar movimiento
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del movimiento
 *     responses:
 *       '200':
 *         description: Eliminado correctamente
 */
router.delete("/:id", validatorGetMovimiento, deleteMovimientos)

module.exports = router;