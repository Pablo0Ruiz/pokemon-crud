const pokemon = require('./query/pokemon')
const movimientos = require('./query/movimientos')
const pokemonMovimiento = require('./query/pokemonMovimiento')
const combate = require('./query/combate')

module.exports = {
  ...pokemon,
  ...movimientos,
  ...pokemonMovimiento,
  ...combate,
}