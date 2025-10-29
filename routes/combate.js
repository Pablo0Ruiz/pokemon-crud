const express = require('express');
const router = express.Router();
const {validatorOponentes,validatorCombate} = require('../validators/combate')
const {createCombate,updateCombate,getCombates} = require('../controllers/combate')








/**
 * @openapi
 * /api/combate:
 *   get:
 *     tags:
 *       - Combate
 *     summary: Listar combates
 *     description: Obtiene todos los combates
 *     responses:
 *       '200':
 *         description: Lista de combates
 */
router.get('/',getCombates)




/**
 * @openapi
 * /api/combate:
 *   post:
 *     tags:
 *       - Combate
 *     summary: Crear combate
 *     description: Crea un nuevo combate
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oponente1:
 *                 type: string
 *                 description: Nombre o id del primer oponente
 *               oponente2:
 *                 type: string
 *                 description: Nombre o id del segundo oponente
 *     responses:
 *       '200':
 *         description: Combate creado
 *       '400':
 *         description: Error de validación
 */
router.post('/',validatorOponentes,createCombate)

/**
 * @openapi
 * /api/combate/{id}:
 *   put:
 *     tags:
 *       - Combate
 *     summary: Actualizar combate
 *     description: Actualiza un combate existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del combate
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       '200':
 *         description: Combate actualizado
 *       '400':
 *         description: Error de validación
 */
router.put('/:id',validatorCombate,updateCombate)


module.exports = router



