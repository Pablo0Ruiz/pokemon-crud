const { check } = require("express-validator")

const validateResults = require("../utils/handleValidator")


const validatorCreatePokemon = [
    check('nombre').exists().notEmpty().isString().withMessage('nombre is required'),
    
    check('nivel').exists().notEmpty().isNumeric().withMessage('nivel is required'),
    
    check('tipo').exists().notEmpty().isString().withMessage('tipo is required'),
    
    check('ps_actuales').exists().notEmpty().isNumeric().withMessage('ps_actuales is required'),
    
    check('ps_totales').exists().notEmpty().isNumeric().withMessage('ps_totales is required'),
    
    check('ataque_base').exists().notEmpty().isNumeric().withMessage('ataque_base is required'),
    
    check('defensa_base').exists().notEmpty().isNumeric().withMessage('defensa_base is required'),
    
    check('atq_esp_base').exists().notEmpty().isNumeric().withMessage('atq_esp_base is required'),
    
    check('def_esp_base').exists().notEmpty().isNumeric().withMessage('def_esp_base is required'),
    
    check('velocidad_base').exists().notEmpty().isNumeric().withMessage('velocidad_base is required'),
    
     (req, res, next) => {

        return validateResults(req, res, next)

    }

]

const validatorCreatePokemonUpdate = [
    check('nombre').optional().isString().withMessage('nombre debe ser un string'),
    check('nivel').optional().isNumeric().withMessage('nivel debe ser numérico'),
    check('tipo').optional().isString().withMessage('tipo debe ser un string'),
    check('ps_actuales').optional().isNumeric().withMessage('ps_actuales debe ser numérico'),
    check('ps_totales').optional().isNumeric().withMessage('ps_totales debe ser numérico'),
    check('ataque_base').optional().isNumeric().withMessage('ataque_base debe ser numérico'),
    check('defensa_base').optional().isNumeric().withMessage('defensa_base debe ser numérico'),
    check('atq_esp_base').optional().isNumeric().withMessage('atq_esp_base debe ser numérico'),
    check('def_esp_base').optional().isNumeric().withMessage('def_esp_base debe ser numérico'),
    check('velocidad_base').optional().isNumeric().withMessage('velocidad_base debe ser numérico'),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
];


const validatorGetPokemon =[
    check('id').exists().notEmpty().isNumeric().withMessage('id is requires'),

    (req, res, next) => {

        return validateResults(req, res, next)

    }

]




module.exports = {validatorCreatePokemon,validatorGetPokemon,validatorCreatePokemonUpdate}