# Metrics
* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Wed Dec 16 2026 11:23:19 GMT+0000 (Coordinated Universal Time)
* __Method:__ `npm run metrics` (samples: 5)
* __startup:__ time elapsed to setup the application
* __listen:__ time elapsed until the http server is ready to accept requests (cold start)

| | startup(ms) | listen(ms) |
|-| -       | -      |
| 1-startup-routes-schema.cjs | 75.85 | 100.99 |
| 1-startup-routes.cjs | 76.61 | 86.06 |
| 10-startup-routes-schema.cjs | 77.25 | 104.00 |
| 10-startup-routes.cjs | 76.86 | 86.72 |
| 100-startup-routes-schema.cjs | 80.88 | 109.06 |
| 100-startup-routes.cjs | 80.42 | 96.66 |
| 1000-startup-routes-schema.cjs | 116.94 | 163.67 |
| 1000-startup-routes.cjs | 116.92 | 151.67 |
| 10000-startup-routes-schema.cjs | 313.94 | 550.24 |
| 10000-startup-routes.cjs | 323.96 | 558.21 |
| startup-listen.cjs | 77.62 | 88.69 |
