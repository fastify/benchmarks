'use strict'

const Koa = require('koa')
const app = new Koa()

function Employee ({ id = null, title = null, employer = null } = {}) {
  this.id = id
  this.title = title
  this.employer = employer
}

app.use(ctx => {
  const jobs = []

  for (let i = 0; i < 200; i += 1) {
    jobs[i] = new Employee({
      id: i,
      title: 'Software engineer',
      employer: 'Fastify'
    })
  }

  ctx.body = jobs
})

const _server = app.listen(3000)

process.on('SIGINT', () => {
  _server.close()
})
