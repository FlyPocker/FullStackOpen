const express = require('express')
const app = express()
const personsRouter = require('./controllers/persons')
const cors = require('cors')

app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

app.use('/api/numbers', personsRouter)

app.get('/health', (req, res) => {
  res.send('ok')
})
const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}
app.use(errorHandler)

module.exports = app