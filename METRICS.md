# Metrics
* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Wed Dec 16 2026 11:26:12 GMT+0000 (Coordinated Universal Time)
* __Method:__ `npm run metrics` (samples: 5)
* __startup:__ time elapsed to setup the application
* __listen:__ time elapsed until the http server is ready to accept requests (cold start)

| | startup(ms) | listen(ms) |
|-| -       | -      |
| 1-startup-routes-schema.cjs | 94.11 | 126.55 |
| 1-startup-routes.cjs | 96.20 | 107.10 |
| 10-startup-routes-schema.cjs | 96.29 | 130.87 |
| 10-startup-routes.cjs | 97.45 | 109.19 |
| 100-startup-routes-schema.cjs | 104.20 | 142.54 |
| 100-startup-routes.cjs | 102.89 | 122.79 |
| 1000-startup-routes-schema.cjs | 149.10 | 206.37 |
| 1000-startup-routes.cjs | 152.17 | 195.44 |
| 10000-startup-routes-schema.cjs | 383.92 | 659.27 |
| 10000-startup-routes.cjs | 413.61 | 694.77 |
| startup-listen.cjs | 95.00 | 106.64 |
