# Metrics
* __Machine:__ linux x64 | 4 vCPUs | 15.6GB Mem
* __Node:__ `v24.24.0`
* __Run:__ Wed Dec 16 2026 11:13:36 GMT+0000 (Coordinated Universal Time)
* __Method:__ `npm run metrics` (samples: 5)
* __startup:__ time elapsed to setup the application
* __listen:__ time elapsed until the http server is ready to accept requests (cold start)

| | startup(ms) | listen(ms) |
|-| -       | -      |
| 1-startup-routes-schema.cjs | 59.31 | 80.06 |
| 1-startup-routes.cjs | 57.49 | 65.15 |
| 10-startup-routes-schema.cjs | 59.53 | 81.41 |
| 10-startup-routes.cjs | 59.31 | 67.22 |
| 100-startup-routes-schema.cjs | 62.73 | 85.83 |
| 100-startup-routes.cjs | 62.75 | 76.61 |
| 1000-startup-routes-schema.cjs | 93.27 | 133.37 |
| 1000-startup-routes.cjs | 90.25 | 119.03 |
| 10000-startup-routes-schema.cjs | 269.05 | 448.05 |
| 10000-startup-routes.cjs | 259.89 | 452.00 |
| startup-listen.cjs | 57.87 | 66.04 |
