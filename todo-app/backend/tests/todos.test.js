const mongoose = require('mongoose')
const request = require('supertest')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../src/app')

let mongod

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri('todos'))
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

beforeEach(async () => {
  await mongoose.connection.db.dropDatabase()
})

describe('todo API', () => {
  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ status: 'ok' })
  })

  test('POST /api/todos creates and lists todos', async () => {
    const create = await request(app)
      .post('/api/todos')
      .send({ title: 'Buy milk', description: '2% milk' })
    expect(create.status).toBe(201)
    expect(create.body.title).toBe('Buy milk')
    expect(create.body.completed).toBe(false)
    expect(create.body.id).toBeTruthy()

    const list = await request(app).get('/api/todos')
    expect(list.status).toBe(200)
    expect(list.body).toHaveLength(1)
    expect(list.body[0].id).toBe(create.body.id)
  })

  test('POST /api/todos rejects empty title', async () => {
    const res = await request(app).post('/api/todos').send({ title: '   ' })
    expect(res.status).toBe(400)
    expect(res.body.detail).toBeTruthy()
  })

  test('GET /api/todos/:id returns 404 for unknown todo', async () => {
    const id = new mongoose.Types.ObjectId()
    const res = await request(app).get(`/api/todos/${id}`)
    expect(res.status).toBe(404)
  })

  test('PUT /api/todos/:id updates a todo', async () => {
    const created = await request(app)
      .post('/api/todos')
      .send({ title: 'Write code' })
    const todoId = created.body.id

    const res = await request(app)
      .put(`/api/todos/${todoId}`)
      .send({ completed: true, title: 'Write code!' })
    expect(res.status).toBe(200)
    expect(res.body.completed).toBe(true)
    expect(res.body.title).toBe('Write code!')
  })

  test('DELETE /api/todos/:id deletes a todo', async () => {
    const created = await request(app)
      .post('/api/todos')
      .send({ title: 'Temp' })
    const todoId = created.body.id

    const del = await request(app).delete(`/api/todos/${todoId}`)
    expect(del.status).toBe(204)

    const get = await request(app).get(`/api/todos/${todoId}`)
    expect(get.status).toBe(404)
  })

  test('todos are listed newest first', async () => {
    await request(app).post('/api/todos').send({ title: 'First' })
    await new Promise((resolve) => setTimeout(resolve, 5))
    await request(app).post('/api/todos').send({ title: 'Second' })

    const res = await request(app).get('/api/todos')
    expect(res.body.map((t) => t.title)).toEqual(['Second', 'First'])
  })
})
