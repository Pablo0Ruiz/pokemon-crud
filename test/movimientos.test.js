const request = require('supertest')
const app = require('../app')


const unique = (p) => `${p}-${Date.now()}-${Math.floor(Math.random() * 1000)}`

describe('Movimientos CRUD', () => {
  const base = '/api/movimientos'
  let id
  const nombre = unique('Movimiento')

  

  it('POST crea un movimiento', async () => {
    const res = await request(app).post(base).send({
      nombre,
      poder: 50,
      tipo: 'fuego'
    });
    console.log(res.body)
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message', 'movimiento created successfully ');
  });

  it('GET lista movimientos', async () => {
    const res = await request(app).get(base)
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
    const found = res.body.data.find(m => m.nombre === nombre)
    expect(found).toBeTruthy()
    id = found.id
  })

  it('GET por id devuelve el movimiento', async () => {
    const res = await request(app).get(`${base}/${id}`)
    expect(res.status).toBe(200)
    expect(res.body.data).toBeTruthy()
    expect(res.body.data.id).toBe(id)
  })

  it('PUT actualiza el movimiento', async () => {
    const res = await request(app).put(`${base}/${id}`).send({ poder: 55 })
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('message', 'movimiento updated successfully');
  })

  it('DELETE elimina el movimiento', async () => {
    const res = await request(app).delete(`${base}/${id}`)
    expect(res.statusCode).toBe(200)
    expect(res.body).toHaveProperty('message', 'movimiento deleted successfully ');
  })
})
