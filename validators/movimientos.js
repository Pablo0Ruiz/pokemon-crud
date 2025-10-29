const { check, query } = require("express-validator")

const validateResults = require("../utils/handleValidator")

const validatorCreateMovimiento = [

    check('nombre').exists().notEmpty().isString().withMessage('nombre is required'),

    check('poder').exists().notEmpty().isNumeric().withMessage('poder is required'),

    check('tipo')
        .exists().notEmpty().isString().withMessage('tipo is required')
        .isIn(['acero', 'fuego', 'electrico']).withMessage('tipo must be one of: acero, fuego, electrico'),

    (req, res, next) => {

        return validateResults(req, res, next)

    }

]


const validatorCreateMovimientoUpdate = [
    check('nombre')
        .optional({ checkFalsy: true })
        .isString().withMessage('nombre debe ser un string'),
    check('poder')
        .optional({ checkFalsy: true })
        .isNumeric().withMessage('poder debe ser numérico'),
    check('tipo')
        .optional({ checkFalsy: true })
        .isString().withMessage('tipo debe ser un string')
        .isIn(['acero', 'fuego', 'electrico']).withMessage('tipo debe ser acero, fuego o electrico'),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]


const validatorGetMovimiento = [
    check('id').exists().notEmpty().isNumeric().withMessage('id is requires'),

    (req, res, next) => {

        return validateResults(req, res, next)

    }

]


const validatorGetMovimientosByNombre = [
    query('nombre').exists().notEmpty().isString().withMessage('nombre is required'),
    (req, res, next) => {
        validateResults(req, res, next)
    }
]

module.exports = { validatorCreateMovimiento, validatorGetMovimiento, validatorGetMovimientosByNombre,validatorCreateMovimientoUpdate }