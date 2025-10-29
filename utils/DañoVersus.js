function getEfectividad(tipoAtaque, tipoDefensor) {

  if (tipoAtaque === "acero" && tipoDefensor === "acero") return 0.5;
  if (tipoAtaque === "acero" && tipoDefensor === "electrico") return 0.5;
  if (tipoAtaque === "acero" && tipoDefensor === "fuego") return 0.5;

  if (tipoAtaque === "fuego" && tipoDefensor === "fuego") return 0.5;
  if (tipoAtaque === "fuego" && tipoDefensor === "acero") return 2;
  if (tipoAtaque === "fuego" && tipoDefensor === "electrico") return 1;

  if (tipoAtaque === "electrico" && tipoDefensor === "electrico") return 0.5;
  if (tipoAtaque === "electrico" && tipoDefensor === "acero") return 1;
  if (tipoAtaque === "electrico" && tipoDefensor === "fuego") return 1;


}


const danoVersus = (pokemon, movimiento, oponente) => {
  if (!pokemon || !movimiento || !oponente) {
    console.log('Faltan datos')
    return 0;
  }
  
  const movimientoPokemon = Array.isArray(pokemon.movimientos)
    ? pokemon.movimientos.find(p => p.nombre === movimiento.nombre)
    : null;

  if (!movimientoPokemon) return 0;


  const nivel = pokemon.nivel;
  const defensa = oponente.defensa_base;
  const poder = movimiento.poder;
  const ataque = pokemon.ataque_base;


  const Random = Math.floor(Math.random() * (100 - 85 + 1) + 85);
  const efectividad = getEfectividad(movimiento.tipo, oponente.tipo);

  let danoBase = ((2 * nivel / 5 + 2) * ataque * poder / defensa / 50) * efectividad * Random / 100;

  return Math.floor(danoBase)
}




module.exports = { danoVersus, getEfectividad };
