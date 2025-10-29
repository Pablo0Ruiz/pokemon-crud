const request = require('supertest')
const app = require('../app')

const unique = () => Date.now().toString()

describe('Pokemon CRUD', () => {
  const base = '/api/pokemon'
  let createdId
  const nombre = 'Poke-' + unique()

  

  it('POST /api/pokemon crea un pokemon', async () => {
    const res = await request(app).post(base).send({
      nombre,
      nivel: 10,
      tipo: 'acero',
      ps_actuales: 30,
      ps_totales: 30,
      ataque_base: 15,
      defensa_base: 12,
      atq_esp_base: 8,
      def_esp_base: 9,
      velocidad_base: 7
    })
    expect(res.statusCode).toBe(200)
  })

  it('GET /api/pokemon lista pokemons', async () => {
    const res = await request(app).get(base)
    expect(res.statusCode).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
    const found = res.body.data.find(p => p.nombre === nombre)
    expect(found).toBeTruthy()
    createdId = found.id
  })

  it('GET /api/pokemon/:id obtiene por id', async () => {
    const res = await request(app).get(`${base}/${createdId}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.data).toBeTruthy()
    expect(res.body.data.id).toBe(createdId)
  })

  it('PUT /api/pokemon/:id actualiza campos', async () => {
    const res = await request(app).put(`${base}/${createdId}`).send({ nivel: 11 })
    expect(res.statusCode).toBe(200)
  })

  it('DELETE /api/pokemon/:id elimina el pokemon', async () => {
    const res = await request(app).delete(`${base}/${createdId}`)
    expect(res.statusCode).toBe(200)
  })
})
