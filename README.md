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
* __Run:__ Wed Dec 16 2026 12:07:30 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 localhost:3000` (two rounds; one to warm-up, one to measure)

|                          | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--                      | --:      | --:    | :-:        | --:          | --:           |
| restana                  | 6.1.0    | ✓      | 103867.2   | 9.06         | 18.52         |
| 0http                    | 5.2.0    | ✓      | 101374.4   | 9.51         | 18.08         |
| node-http                | v24.24.0 | ✗      | 100144.0   | 9.56         | 17.86         |
| polka                    | 0.5.2    | ✓      | 99988.8    | 9.53         | 17.83         |
| connect                  | 3.7.0    | ✗      | 98667.2    | 9.66         | 17.60         |
| fastify                  | 5.12.10  | ✓      | 97097.6    | 9.90         | 17.41         |
| micro                    | 10.0.2   | ✗      | 94649.6    | 9.98         | 16.88         |
| hono                     | 4.13.24  | ✓      | 94028.8    | 10.10        | 15.42         |
| connect-router           | 2.3.0    | ✓      | 93860.8    | 10.15        | 16.74         |
| srvx                     | 1.0.8    | ✗      | 91441.6    | 10.43        | 14.82         |
| adonisjs                 | 9.4.1    | ✓      | 89832.0    | 10.60        | 16.02         |
| h3                       | 2.0.8    | ✓      | 86990.4    | 11.01        | 15.27         |
| elysia                   | 1.4.32   | ✓      | 86408.0    | 11.03        | 14.17         |
| whatwg-node-server       | 0.13.3   | ✗      | 86267.2    | 11.06        | 15.39         |
| koa                      | 3.3.0    | ✗      | 79228.8    | 12.14        | 14.13         |
| restify                  | 12.1.0   | ✓      | 78083.2    | 12.27        | 14.07         |
| koa-router               | 15.7.1   | ✓      | 74297.6    | 13.04        | 13.25         |
| hapi                     | 21.4.14  | ✓      | 73427.2    | 13.13        | 13.10         |
| express                  | 5.3.0    | ✓      | 72841.6    | 13.21        | 12.99         |
| microrouter              | 3.1.3    | ✓      | 70161.2    | 13.78        | 12.51         |
| express-with-middlewares | 5.3.0    | ✓      | 63563.2    | 15.17        | 23.64         |
| fastify-big-json         | 5.12.10  | ✓      | 28154.8    | 35.01        | 323.96        |
| trpc-router              | 11.36.8  | ✓      | 24144.5    | 40.91        | 5.50          |

# POST Benchmarks

* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Wed Dec 16 2026 12:07:30 GMT+0000 (Coordinated Universal Time)
* __Method:__ `autocannon -c 100 -d 40 -p 10 -m POST -H content-type=application/json -b '{"hello":"world"}' localhost:3000` (two rounds; one to warm-up, one to measure)

|           | Version  | Router | Requests/s | Latency (ms) | Throughput/Mb |
| :--       | --:      | --:    | :-:        | --:          | --:           |
| node-http | v24.24.0 | ✗      | 74678.4    | 12.88        | 13.32         |
| fastify   | 5.12.10  | ✓      | 67673.2    | 14.28        | 12.13         |
| hono      | 4.13.24  | ✓      | 61185.6    | 15.89        | 10.04         |
| h3        | 2.0.8    | ✓      | 58077.6    | 16.64        | 10.19         |
| koa       | 3.3.0    | ✗      | 49996.0    | 19.45        | 8.92          |
| restify   | 12.1.0   | ✓      | 48203.2    | 20.31        | 8.69          |
| express   | 5.3.0    | ✓      | 47825.6    | 20.37        | 8.53          |
| hapi      | 21.4.14  | ✓      | 31589.8    | 31.17        | 5.63          |
