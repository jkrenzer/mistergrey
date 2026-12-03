# ADR 0001: Provisional realm isolation boundary

**Status:** proposed Markdown fallback while the Protonotary documentation and
requirements workflow tool is unavailable; not an accepted decision.

## Context

The [strict realm isolation requirement](../requirements/protonotary.md)
requires users, devices, providers, credentials and VLAN policies to remain
isolated across multiple realms and profiles.

## Proposed decision

Resolve and authorize a single realm at the backend boundary, then explicitly
scope resource access and policy evaluation to that realm. Apply authorization
on the server, not just in the admin or captive UI. Reject ambiguous realm
selection and cross-realm access. The
[implementation specification](../specs/protonotary.md) describes the
intended checks; the detailed model and routing remain open.

## Alternatives and consequences

Relying on clients or globally unique identifiers alone would make isolation
dependent on assumptions outside the authorization boundary. Explicit scoping
requires every storage query, integration and policy evaluation to preserve
realm context, with contract and negative tests; it does not by itself define
the storage schema or API.

When Protonotary becomes available, review this proposed decision with its
linked requirement and specification, preserve their traceability, and adopt,
revise or replace the fallback through the agreed workflow.
