const { check, param } = require("express-validator")

const validateResults = require("../utils/handleValidator")

const validatorMovimientoPokemon = [
    param('id').exists().notEmpty().isNumeric().withMessage('pokemon id is required'),
    check('idMovimiento').exists().notEmpty().isNumeric().withMessage('idMovimiento is required'),
    check('slot').exists().notEmpty().isInt({ min: 1, max: 4 }).withMessage('slot must be between 1 and 4'),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]





module.exports = { validatorMovimientoPokemon }