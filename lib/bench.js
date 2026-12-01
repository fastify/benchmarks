#!/usr/bin/env node

import { access } from 'node:fs/promises'
import { fork } from 'node:child_process'
import { once } from 'node:events'
import ora from 'ora'
import { join } from 'node:path'
import { fire } from './autocannon.js'
import { scenario } from './scenarios.js'

const doBench = async (opts, handler) => {
  const { serversDirectory, resultsDirectory, request } = scenario(opts.scenario)
  const autocannonOpts = { ...opts, ...request }
  const spinner = ora(`Started ${handler}`).start()
  let forked
  try {
    await access(join(serversDirectory, handler + '.cjs'))
    forked = fork(join(serversDirectory, handler + '.cjs'))
  } catch {
    forked = fork(join(serversDirectory, handler + '.mjs'))
  }

  try {
    spinner.color = 'magenta'
    spinner.text = `Warming ${handler}`
    await fire(autocannonOpts, handler)
    spinner.color = 'yellow'
    spinner.text = `Working ${handler}`
    await fire(autocannonOpts, handler, resultsDirectory)
    spinner.text = `Results saved for ${handler}`
    spinner.succeed()
    return true
  } catch (error) {
    return console.log(error)
  } finally {
    spinner.stop()
    if (forked.exitCode === null && forked.signalCode === null) {
      const exited = once(forked, 'exit')
      const timeout = setTimeout(() => forked.kill('SIGKILL'), 5000)
      try {
        forked.kill('SIGINT')
        await exited
      } finally {
        clearTimeout(timeout)
      }
    }
  }
}

let index = 0
const start = async (opts, list) => {
  if (list.length === index) {
    return true
  }

  try {
    await doBench(opts, list[index])
    index += 1
    return start(opts, list)
  } catch (error) {
    return console.log(error)
  }
}

export default start
