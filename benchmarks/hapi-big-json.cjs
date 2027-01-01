'use strict'

const Hapi = require('@hapi/hapi')

function Employee ({ id = null, title = null, employer = null } = {}) {
  this.id = id
  this.title = title
  this.employer = employer
}

async function start () {
  const server = Hapi.server({ port: 3000, debug: false })

  server.route({
    method: 'GET',
    path: '/',
    config: {
      cache: false,
      response: {
        ranges: false
      },
      state: { parse: false }
    },
    handler: function () {
      const jobs = []

      for (let i = 0; i < 200; i += 1) {
        jobs[i] = new Employee({
          id: i,
          title: 'Software engineer',
          employer: 'Fastify'
        })
      }

      return jobs
    }
  })

  await server.start()
}

start()
