const request = require('supertest')
const app = require('../app')

const unique = (p) => `${p}-${Date.now()}-${Math.floor(Math.random()*1000)}`

describe('Combate', () => {
  const combateBase = '/api/combate'
  const relBase = '/api/pokemonMovimiento'
  let poke1Id, poke2Id
  let combId
  const poke1Name = unique('PokeA')
  const poke2Name = unique('PokeB')
  const move1Name = unique('Puño de bala')
  const move2Name = unique('Chispa')

  it('prepara pokemons y movimientos', async () => {

    await request(app).post('/api/movimientos').send({ nombre: move1Name, poder: 40, tipo: 'acero' })
    await request(app).post('/api/movimientos').send({ nombre: move2Name, poder: 40, tipo: 'electrico' })

    await request(app).post('/api/pokemon').send({
      nombre: poke1Name,
      nivel: 10,
      tipo: 'acero',
      ps_actuales: 35,
      ps_totales: 35,
      ataque_base: 15,
      defensa_base: 12,
      atq_esp_base: 10,
      def_esp_base: 10,
      velocidad_base: 10
    })
    await request(app).post('/api/pokemon').send({
      nombre: poke2Name,
      nivel: 10,
      tipo: 'electrico',
      ps_actuales: 35,
      ps_totales: 35,
      ataque_base: 15,
      defensa_base: 12,
      atq_esp_base: 10,
      def_esp_base: 10,
      velocidad_base: 10
    })


    const listP = await request(app).get('/api/pokemon')
    poke1Id = listP.body.data.find(x => x.nombre === poke1Name).id
    poke2Id = listP.body.data.find(x => x.nombre === poke2Name).id

    const listM = await request(app).get('/api/movimientos')
    const move1Id = listM.body.data.find(x => x.nombre === move1Name).id
    const move2Id = listM.body.data.find(x => x.nombre === move2Name).id


    await request(app).put(`${relBase}/${poke1Id}`).send({ idMovimiento: move1Id, slot: 1 })
    await request(app).put(`${relBase}/${poke2Id}`).send({ idMovimiento: move2Id, slot: 1 })
  })

  it('POST /api/combate crea un combate por nombres', async () => {
    const res = await request(app).post(combateBase).send({ oponente1: poke1Name, oponente2: poke2Name })
    expect(res.statusCode).toBe(200)
    expect(res.body.id).toBeDefined()
    expect(res.body.estado).toBeDefined()
    combId = res.body.id
  })

  it('GET /api/combate lista combates', async () => {
    const res = await request(app).get(combateBase)
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.find(c => c.id === combId)).toBeTruthy()
  })

  it('PUT /api/combate/:id aplica turno y actualiza vidas', async () => {
    const res = await request(app).put(`${combateBase}/${combId}`).send({ ataque1: move1Name, ataque2: move2Name })
    expect(res.statusCode).toBe(200)
    expect(res.body.vidaOponente1).toBeGreaterThanOrEqual(0)
    expect(res.body.vidaOponente2).toBeGreaterThanOrEqual(0)
    expect(res.body.estado).toBeDefined()
    expect(res.body.ataques).toBeDefined()
  })
})
