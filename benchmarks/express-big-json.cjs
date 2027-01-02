'use strict'

const express = require('express')

const app = express()

app.disable('etag')
app.disable('x-powered-by')

function Employee ({ id = null, title = null, employer = null } = {}) {
  this.id = id
  this.title = title
  this.employer = employer
}

app.get('/', function (_req, res) {
  const jobs = []

  for (let i = 0; i < 200; i += 1) {
    jobs[i] = new Employee({
      id: i,
      title: 'Software engineer',
      employer: 'Fastify'
    })
  }

  res.json(jobs)
})

app.listen(3000)
