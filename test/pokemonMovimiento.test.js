const request = require('supertest')
const app = require('../app')

const unique = (p) => `${p}-${Date.now()}-${Math.floor(Math.random()*1000)}`

describe('Relación Pokemon-Movimiento', () => {
  const base = '/api/pokemonMovimiento'
  let pokemonId
  let movimientoId
  const nombrePoke = unique('RelPoke')
  const nombreMove = unique('RelMove')

  it('prepara datos: crea pokemon y movimiento', async () => {
    const p = await request(app).post('/api/pokemon').send({
      nombre: nombrePoke,
      nivel: 5,
      tipo: 'fuego',
      ps_actuales: 20,
      ps_totales: 20,
      ataque_base: 10,
      defensa_base: 8,
      atq_esp_base: 6,
      def_esp_base: 6,
      velocidad_base: 7
    })
    expect(p.status).toBe(200)

    const listP = await request(app).get('/api/pokemon')
    pokemonId = listP.body.data.find(x => x.nombre === nombrePoke).id

    const m = await request(app).post('/api/movimientos').send({
      nombre: nombreMove,
      poder: 40,
      tipo: 'fuego'
    })
    expect(m.status).toBe(200)

    const listM = await request(app).get('/api/movimientos')
    movimientoId = listM.body.data.find(x => x.nombre === nombreMove).id
  })

  it('PUT asigna un movimiento al pokemon en un slot', async () => {
    const res = await request(app)
      .put(`${base}/${pokemonId}`)
      .send({ idMovimiento: movimientoId, slot: 1 })
    expect(res.status).toBe(200)
  })

  it('DELETE elimina el movimiento del slot', async () => {
    const res = await request(app)
      .delete(`${base}/${pokemonId}`)
      .send({ idMovimiento: movimientoId, slot: 1 })
    expect(res.status).toBe(200)
  })
})
