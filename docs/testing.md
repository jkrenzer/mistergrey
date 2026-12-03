# Test and benchmark plan

This is a plan, not a record of tests run or performance measured. Implement
tests alongside their components and run `.venv/bin/poe check`.
Browser tests need Playwright Chromium and platform dependencies as described in
the [developer guide](development.md). `.venv/bin/poe coverage` runs the
coverage suites; `.venv/bin/poe benchmark` runs the current Python benchmarks.
The Stage 0 smoke benchmark does not establish a product baseline.

## Planned test coverage

- Unit tests for policy, realm selection, validation, failure behavior and
  sensitive-data redaction.
- Versioned Python and TypeScript plugin contract tests: discovery or explicit
  registration, compatibility, invalid configuration, lifecycle and failure
  handling. Test backend authorization independently of frontend controls.
- Later-stage Schemathesis tests against the machine-readable admin and captive
  API contracts, including authorization and realm isolation; these are planned,
  not installed or implemented.
- Integration tests for FreeRADIUS, backend and network-device attribute
  mappings; test allowed, denied, restricted, ambiguous realm and unavailable
  dependency cases. Validate UniFi and EAP only against an agreed support matrix
  and real or representative devices.
- Playwright browser tests for administrative and portal flows and access
  controls.
- Later-stage Compose-based end-to-end tests using real FreeRADIUS and SQLite
  with controlled UniFi and identity-provider substitutes for reproducible
  startup, migrations, login/VLAN decisions, failure behavior and cleanup.
  Compose is a test/development option, not an adopted production delivery
  mechanism; substitutes do not establish device interoperability.
- Later-stage HA pytest fixtures and tests for instance loss, state consistency,
  concurrent decisions, recovery, upgrades and network partitions, including
  an in-flight authentication. Define topology and expected fail-closed or
  restricted behavior first.
- Later-stage Home Assistant pytest fixtures and tests for the separate custom
  integration, including conflict events and the pending-conflict binary
  sensor. Here Home Assistant is distinct from high availability (HA).

## Benchmark baselines

No measured baseline or target exists yet. Capture and version repeatable
baseline results before setting thresholds. For each run record commit, date,
hardware, OS, runtime and dependency versions, topology, configuration, data
volume, warm-up, sample count, concurrency, workload, percentiles and errors.
Exclude secrets and personal data from fixtures and results.

| Scenario | Baseline measurements to capture |
| --- | --- |
| Authentication and authorization | End-to-end throughput, error rate and p50/p95/p99 decision latency at stated concurrency, including RADIUS/backend integration. |
| Portal and admin | Page load and API latency, error rate and concurrency under a representative workload. |
| Dependency degradation | Timeout, deny/restricted response rate and recovery time with identity or storage unavailable. |
| HA failover | Availability, decision errors and recovery time across a defined instance failure and restoration. |
| Resource use | CPU, memory and storage consumption for each workload and topology. |

Set regression budgets only after agreed measurements, deployment constraints
and realistic workloads exist; do not invent baselines.
