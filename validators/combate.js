const { check, param } = require('express-validator')
const validateResults = require('../utils/handleValidator')

const validatorOponentes = [
  check('oponente1').exists().notEmpty().isString().withMessage('oponente1 is required'),
  check('oponente2').exists().notEmpty().isString().withMessage('oponente2 is required'),

  (req, res, next) => {
    return validateResults(req, res, next)
  }
]

const validatorCombate = [
  param('id').exists().notEmpty().isInt({ min: 1 }).withMessage('combat id is required'),
  check('ataque1').optional().isString(),
  check('ataque2').optional().isString(),

  (req, res, next) => {
    return validateResults(req, res, next)
  }
]

module.exports = { validatorOponentes, validatorCombate }
