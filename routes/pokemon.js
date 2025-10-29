const express = require('express')
const {getPokemons,
    getPokemonId,
    createPokemon,
    updatePokemon,
    deletePokemon} = require('../controllers/pokemon')
const {validatorCreatePokemon,validatorGetPokemon,validatorCreatePokemonUpdate} = require('../validators/pokemon')
const router = express.Router()


/**
 * @openapi
 * /api/pokemon:
 *   get:
 *     tags:
 *       - Pokemon
 *     summary: Listar pokémons
 *     description: Obtiene todos los pokémons
 *     responses:
 *       '200':
 *         description: Lista de pokémons
 */

router.get('/',getPokemons)

/**
 * @openapi
 * /api/pokemon/{id}:
 *   get:
 *     tags:
 *       - Pokemon
 *     summary: Obtener pokémon por ID
 *     description: Obtiene un pokémon específico por su ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del pokémon
 *     responses:
 *       '200':
 *         description: Información del pokémon
 */
router.get('/:id',validatorGetPokemon, getPokemonId)

/**
 * @openapi
 * /api/pokemon:
 *   post:
 *     tags:
 *       - Pokemon
 *     summary: Crear pokémon
 *     description: Crea un nuevo pokémon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/pokemon'
 *     responses:
 *       '200':
 *         description: Pokémon creado
 *       '400':
 *         description: Error de validación
 */
router.post("/",validatorCreatePokemon, createPokemon)

/**
 * @openapi
 * /api/pokemon/{id}:
 *   put:
 *     tags:
 *       - Pokemon
 *     summary: Actualizar pokémon
 *     description: Actualiza un pokémon existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del pokémon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/pokemon'
 *     responses:
 *       '200':
 *         description: Pokémon actualizado
 *       '400':
 *         description: Error de validación
 */
router.put("/:id", validatorGetPokemon, validatorCreatePokemonUpdate, updatePokemon)

/**
 * @openapi
 * /api/pokemon/{id}:
 *   delete:
 *     tags:
 *       - Pokemon
 *     summary: Eliminar pokémon
 *     description: Elimina un pokémon por su ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del pokémon
 *     responses:
 *       '200':
 *         description: Eliminado correctamente
 */
router.delete("/:id", validatorGetPokemon, deletePokemon)

module.exports = router;