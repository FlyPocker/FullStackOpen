const test = require('node:test')
const assert = require('node:assert/strict')
const request = require('supertest')

process.env.NODE_ENV = 'test'
const Person = require('../models/person')
const app = require('../index')

test('the application module can be loaded', () => {
  assert.equal(typeof app, 'function')
})

test('rejects a person without a name or number', async () => {
  const response = await request(app)
    .post('/api/persons')
    .send({})

  assert.equal(response.status, 400)
  assert.equal(response.body.error, 'name or number is missing')
})

test('returns a 404 for an unknown endpoint', async () => {
  const response = await request(app)
    .get('/not-found')

  assert.equal(response.status, 404)
  assert.deepEqual(response.body, { error: 'unknown endpoint' })
})

test('rejects a phone number with an invalid format', async () => {
  const person = new Person({ name: 'Test Person', number: '12345678' })

  await assert.rejects(
    person.validate(),
    error => error.errors.number.message === '12345678 is not a valid phone number!'
  )
})
