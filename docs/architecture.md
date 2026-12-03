# Architecture (provisional)

## Scope and principles

mistergrey is intended to combine Python, TypeScript and FreeRADIUS to provide
configurable captive-portal login and VLAN assignment. It is not yet a deployed
system. Keep authentication, authorization, policy and presentation separate;
make extension points explicit; preserve auditable decisions without recording
credentials. Deny access or fall back to an explicitly configured restricted
network when policy or a dependency fails, rather than silently granting
access. Specific fallback behavior is a deployment decision.

## Planned boundaries

| Component | Responsibility | Boundary |
| --- | --- | --- |
| Network access devices | Enforce VLAN and redirect behavior and communicate with RADIUS. | Vendor-specific setup is outside the core policy engine; validate device capabilities. |
| FreeRADIUS | Handle RADIUS protocol and integrate authentication/authorization. | Calls a bounded backend interface and returns authorized RADIUS attributes; do not make UI logic authoritative. |
| Python backend and policy | Identity integration, realm and policy selection, sessions, decisions and persistence. | Expose a versioned API; validate inputs and isolate plugins. |
| Captive portal | Present login flows and communicate with the backend. | It does not choose VLANs or bypass backend authorization. |
| TypeScript admin frontend | Configure and observe the system through authorized APIs. | Browser code holds no server secrets and does not directly configure network devices. |
| Plugin integrations | Add identity, policy, or UI integration as agreed by their contracts. | Explicit registration and versioned capabilities; no implicit trust. |
| Storage and operations | Persist configuration and required session state; provide observability, backup and deployment. | Sensitive data, retention, migrations and availability must be specified. |

Support multiple realms and profiles with **strict isolation** of users,
devices, providers, credentials and VLAN policies across realms. Profile and
realm selection must not implicitly share data or authorization. Define and
test their routing and precedence before implementation.

A typical intended flow is: a network device requests RADIUS authorization,
FreeRADIUS delegates identity/policy evaluation to the backend, and the
decision returns an approved VLAN or a configured restricted/deny response.
Where a captive portal is used, it collects the necessary user interaction
through the backend; network enforcement remains on the device. Exact
protocols, session transitions and attribute mappings require a specification.

## Cross-cutting constraints

- **Realm routing and API:** define how identity/realm selection is made and
  validated. Provide separate admin and captive APIs, versioned using SemVer,
  with machine-readable version and kind information. Specify compatibility
  and deprecation policies; routing rules and API paths remain undecided.
- **First-party forms and transport:** HTTPS is preferred. Encrypt first-party
  form data at the application layer even over HTTPS, with no plaintext fallback.
  Captive HTTP is opt-in and must warn that scripts and keys delivered over HTTP are
  unauthenticated and can be replaced; application-layer encryption alone
  cannot guarantee confidentiality or integrity in that situation. Specify key
  authentication and failure handling before implementation.
- **UniFi and EAP:** device-specific captive portal and VLAN capabilities,
  RADIUS integration, EAP methods, certificate handling and limitations must be
  investigated and tested; no UniFi or EAP support is promised.
- **UniFi VLAN changes:** check the current device state for conflicts before
  applying edits, and verify the resulting VLAN state after applying them. On a
  conflict, alert and pause by default; configurable alternatives are overwrite
  or silent abort. A later Home Assistant integration should expose a conflict
  event and pending-conflict binary sensor. Define atomicity, authorization,
  verification and recovery before implementation.
- **Persistence and dependency health:** SQLite is the initial backend behind a
  persistence boundary that permits future database backends. Use explicit
  transactions for changes and define recovery and migrations. Perform a
  lightweight dependency health check before applying configured outage
  behavior. Distinguish unhealthy or unreachable dependencies from ordinary
  authorization denial.
- **Logging and CLI:** use Python's standard logging for diagnostics; reserve
  CLI stdout for command results. Never log passwords, tokens or secrets.
- **High availability:** define state ownership, consistency, failover,
  recovery, operational delivery and any single points of failure before
  claiming HA. Shared session and policy state must not accidentally grant
  access during failover.
- **Security and privacy:** authenticate and authorize administrative actions;
  protect secrets and transport; validate untrusted plugin and network inputs;
  avoid logging passwords, tokens or unnecessary personal data. Define data
  retention, audit access and deletion before production use.
- **Extensibility:** Python and TypeScript registration patterns are described
  in [plugins](plugins.md), but registry, distribution and compatibility
  policies remain open.

See [open decisions](decisions/open-decisions.md), the
[test and benchmark plan](testing.md), and the provisional Markdown fallback
for the unavailable Protonotary workflow:
[requirement](requirements/protonotary.md) →
[ADR](decisions/adr-0001-protonotary.md) →
[implementation specification](specs/protonotary.md).
