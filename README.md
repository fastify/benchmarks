<div align="center"> <a href="https://fastify.dev/">
    <img
      src="https://raw.githubusercontent.com/fastify/graphics/HEAD/fastify-landscape-outlined.svg"
      width="650"
      height="auto"
    />
  </a>
</div>

<div align="center">

[![CI](https://github.com/fastify/fastify/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fastify/fastify/actions/workflows/ci.yml)
[![Package Manager
CI](https://github.com/fastify/fastify/actions/workflows/package-manager-ci.yml/badge.svg?branch=main)](https://github.com/fastify/fastify/actions/workflows/package-manager-ci.yml)
[![Web
site](https://github.com/fastify/fastify/actions/workflows/website.yml/badge.svg?branch=main)](https://github.com/fastify/fastify/actions/workflows/website.yml)
[![neostandard javascript style](https://img.shields.io/badge/code_style-neostandard-brightgreen?style=flat)](https://github.com/neostandard/neostandard)
[![CII Best Practices](https://bestpractices.coreinfrastructure.org/projects/7585/badge)](https://bestpractices.coreinfrastructure.org/projects/7585)

</div>

<div align="center">

[![NPM
version](https://img.shields.io/npm/v/fastify.svg?style=flat)](https://www.npmjs.com/package/fastify)
[![NPM
downloads](https://img.shields.io/npm/dm/fastify.svg?style=flat)](https://www.npmjs.com/package/fastify)
[![Security Responsible
Disclosure](https://img.shields.io/badge/Security-Responsible%20Disclosure-yellow.svg)](https://github.com/fastify/fastify/blob/main/SECURITY.md)
[![Discord](https://img.shields.io/discord/725613461949906985)](https://discord.gg/fastify)
[![Contribute with Gitpod](https://img.shields.io/badge/Contribute%20with-Gitpod-908a85?logo=gitpod&color=blue)](https://gitpod.io/#https://github.com/fastify/fastify)
![Open Collective backers and sponsors](https://img.shields.io/opencollective/all/fastify)

</div>

<br />

# TL;DR

* [Fastify](https://github.com/fastify/fastify) is a fast and low overhead web framework for Node.js.
* This package shows how fast it is compared to other JS frameworks: these benchmarks do not pretend to represent a real-world scenario, but they give a **good indication of the framework overhead**.
* The benchmarks are run automatically on GitHub actions, which means they run on virtual hardware that can suffer from the "noisy neighbor" effect; this means that the results can vary.
* For metrics (cold-start) see [metrics.md](./METRICS.md)

# Requirements

To be included in this list, the framework should captivate users' interest. We have identified the following minimal requirements:
- **Ensure active usage**: a minimum of 500 downloads per week
- **Maintain an active repository** with at least one event (comment, issue, PR) in the last month
- The framework must use the **Node.js** HTTP module

> [!NOTE]
> We do not benchmark frameworks built on [uWebSockets.js](https://github.com/uNetworking/uWebSockets.js) (uws), nor
> frameworks that ship with or depend on it, even if they can fall back to `node:http`. uws is not the Node.js HTTP
> module: it is a native HTTP server that replaces Node.js' networking stack, so it measures something different from
> what these benchmarks are designed to compare.

# Usage

Clone this repo. Then

```
node ./benchmark [arguments (optional)]
```

#### Arguments

* `-h`: Help on how to use the tool.
* `bench`:  Benchmark one or more modules.
* `compare`: Get comparative data for your benchmarks.

> Create benchmark before comparing; `benchmark bench`

> You may also compare all test results, at once, in a single table; `benchmark compare -t`

> You can also extend the comparison table with percentage values based on fastest result; `benchmark compare -p`

#### Scenarios

* `get` (default): `GET /` responding with `{ hello: 'world' }`. Servers live in [`benchmarks/`](./benchmarks).
* `post`: `POST /` with a `{"hello":"world"}` JSON body, parsed and echoed back. Servers live in [`benchmarks/post/`](./benchmarks/post).

Pass the scenario as the fifth argument when benchmarking non-interactively, and with `-s` when comparing:

```
node ./benchmark bench y 100 10 40 post
node ./benchmark compare -t -s post
```

# Benchmarks

* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Tue Dec 22 2026 20:39:59 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 localhost:3000` (two rounds; one to warm-up, one to measure)

|                          | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--                      | --:      | --:    | :-:        | --:          | --:           |
| 0http                    | 5.2.0    | ✓      | 89105.6    | 10.80        | 15.89         |
| restana                  | 6.1.0    | ✓      | 85755.2    | 11.23        | 15.29         |
| node-http                | v24.24.0 | ✗      | 85230.4    | 11.15        | 15.20         |
| connect                  | 3.7.0    | ✗      | 84230.4    | 11.32        | 15.02         |
| polka                    | 0.5.2    | ✓      | 84032.0    | 11.34        | 14.99         |
| fastify                  | 5.12.10  | ✓      | 81756.8    | 11.83        | 14.66         |
| srvx                     | 1.0.10   | ✗      | 81206.4    | 11.91        | 13.17         |
| connect-router           | 2.3.0    | ✓      | 78948.8    | 12.09        | 14.08         |
| h3                       | 2.0.8    | ✓      | 78651.2    | 12.24        | 13.80         |
| elysia                   | 1.4.32   | ✓      | 77049.6    | 12.46        | 12.64         |
| hono                     | 4.13.27  | ✓      | 76918.4    | 12.48        | 12.62         |
| micro                    | 10.0.2   | ✗      | 76468.8    | 12.63        | 13.64         |
| adonisjs                 | 9.4.1    | ✓      | 70028.0    | 13.73        | 12.49         |
| whatwg-node-server       | 0.13.3   | ✗      | 64764.0    | 14.92        | 11.55         |
| koa                      | 3.3.0    | ✗      | 62956.8    | 15.37        | 11.23         |
| koa-router               | 15.7.1   | ✓      | 57821.6    | 16.74        | 10.31         |
| restify                  | 12.1.0   | ✓      | 57397.6    | 16.89        | 10.34         |
| express                  | 5.3.0    | ✓      | 55057.6    | 17.62        | 9.82          |
| hapi                     | 21.4.14  | ✓      | 52672.8    | 18.54        | 9.39          |
| microrouter              | 3.1.3    | ✓      | 50454.4    | 19.32        | 9.00          |
| express-with-middlewares | 5.3.0    | ✓      | 45726.4    | 21.34        | 17.01         |
| fastify-big-json         | 5.12.10  | ✓      | 19366.0    | 51.12        | 222.82        |
| trpc-router              | 11.36.15 | ✓      | 16627.4    | 59.61        | 3.79          |

# POST Benchmarks

* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Tue Dec 22 2026 20:39:59 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 -m POST -H content-type=application/json -b '{"hello":"world"}' localhost:3000` (two rounds; one to warm-up, one to measure)

|           | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--       | --:      | --:    | :-:        | --:          | --:           |
| node-http | v24.24.0 | ✗      | 57422.4    | 16.92        | 10.24         |
| fastify   | 5.12.10  | ✓      | 48412.0    | 20.14        | 8.68          |
| h3        | 2.0.8    | ✓      | 43564.8    | 22.47        | 7.64          |
| hono      | 4.13.27  | ✓      | 39731.2    | 24.65        | 6.52          |
| restify   | 12.1.0   | ✓      | 29070.0    | 33.89        | 5.24          |
| express   | 5.3.0    | ✓      | 28284.0    | 34.87        | 5.04          |
| koa       | 3.3.0    | ✗      | 28146.8    | 35.02        | 5.02          |
| hapi      | 21.4.14  | ✓      | 19492.9    | 50.77        | 3.48          |
