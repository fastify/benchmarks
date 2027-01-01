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
* __Run:__ Fri Jan 01 2027 05:39:48 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 localhost:3000` (two rounds; one to warm-up, one to measure)

|                          | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--                      | --:      | --:    | :-:        | --:          | --:           |
| 0http                    | 5.2.1    | ✓      | 100344.0   | 9.43         | 17.90         |
| restana                  | 6.1.0    | ✓      | 98528.0    | 9.68         | 17.57         |
| polka                    | 0.5.2    | ✓      | 93353.6    | 10.22        | 16.65         |
| fastify                  | 5.12.10  | ✓      | 93072.0    | 10.24        | 16.69         |
| node-http                | v24.24.0 | ✗      | 92772.8    | 10.29        | 16.55         |
| srvx                     | 1.0.11   | ✗      | 92254.4    | 10.37        | 14.96         |
| connect                  | 3.7.0    | ✗      | 91920.0    | 10.35        | 16.39         |
| h3                       | 2.0.8    | ✓      | 90704.0    | 10.53        | 15.92         |
| connect-router           | 2.3.0    | ✓      | 90560.0    | 10.53        | 16.15         |
| hono                     | 4.13.28  | ✓      | 87028.8    | 10.99        | 14.28         |
| micro                    | 10.0.2   | ✗      | 86464.0    | 11.09        | 15.42         |
| elysia                   | 1.4.34   | ✓      | 84104.0    | 11.42        | 13.80         |
| adonisjs                 | 9.4.2    | ✓      | 83393.6    | 11.48        | 14.87         |
| whatwg-node-server       | 0.13.4   | ✗      | 76816.0    | 12.54        | 13.70         |
| koa                      | 3.3.1    | ✗      | 69708.4    | 13.85        | 12.43         |
| restify                  | 12.1.0   | ✓      | 69508.8    | 13.90        | 12.53         |
| express                  | 5.3.0    | ✓      | 67402.0    | 14.34        | 12.02         |
| hapi                     | 21.4.15  | ✓      | 65857.6    | 14.67        | 11.74         |
| koa-router               | 15.7.2   | ✓      | 63208.8    | 15.32        | 11.27         |
| microrouter              | 3.1.3    | ✓      | 62596.8    | 15.47        | 11.16         |
| express-with-middlewares | 5.3.0    | ✓      | 56958.4    | 17.07        | 21.19         |
| fastify-big-json         | 5.12.10  | ✓      | 27645.6    | 35.66        | 318.07        |
| trpc-router              | 11.37.2  | ✓      | 20911.2    | 47.32        | 4.77          |

# POST Benchmarks

* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Fri Jan 01 2027 05:39:48 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 -m POST -H content-type=application/json -b '{"hello":"world"}' localhost:3000` (two rounds; one to warm-up, one to measure)

|           | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--       | --:      | --:    | :-:        | --:          | --:           |
| node-http | v24.24.0 | ✗      | 78422.4    | 12.26        | 13.99         |
| fastify   | 5.12.10  | ✓      | 73622.4    | 13.08        | 13.20         |
| h3        | 2.0.8    | ✓      | 65948.4    | 14.67        | 11.57         |
| hono      | 4.13.28  | ✓      | 62944.4    | 15.39        | 10.33         |
| koa       | 3.3.1    | ✗      | 46964.8    | 20.80        | 8.38          |
| restify   | 12.1.0   | ✓      | 45644.8    | 21.40        | 8.23          |
| express   | 5.3.0    | ✓      | 44400.8    | 22.02        | 7.92          |
| hapi      | 21.4.15  | ✓      | 30294.2    | 32.51        | 5.40          |
