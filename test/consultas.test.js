const request = require('supertest')
const app = require('../app')
const unique = (p) => `${p}-${Date.now()}-${Math.floor(Math.random() * 1000)}`

describe('Consultas de movimientos', () => {
  let nombrePoke
  let nombreMove



  beforeAll(async () => {
    nombrePoke = unique('ConsultaPoke')
    nombreMove = unique('ConsultaMove')

    await request(app).post('/api/movimientos').send({ nombre: nombreMove, poder: 40, tipo: 'fuego' })
    await request(app).post('/api/pokemon').send({
      nombre: nombrePoke,
      nivel: 7,
      tipo: 'fuego',
      ps_actuales: 25,
      ps_totales: 25,
      ataque_base: 12,
      defensa_base: 10,
      atq_esp_base: 9,
      def_esp_base: 8,
      velocidad_base: 9
    })
  })

  it('GET list-movimientos devuelve movimientos posibles por nombre de pokemon', async () => {
    const res = await request(app)
      .get('/api/movimientos/list-movimientos')
      .query({ nombre: nombrePoke })
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)

  })

  it('GET list-pokemon-wich-movimiento devuelve pokemons para un movimiento', async () => {
    const res = await request(app)
      .get('/api/movimientos/list-pokemon-wich-movimiento')
      .query({ nombre: nombreMove })

    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
  })
})
