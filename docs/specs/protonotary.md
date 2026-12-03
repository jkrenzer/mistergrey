# Provisional implementation specification: realm isolation

**Status:** illustrative Markdown fallback while the Protonotary documentation
and requirements workflow tool is unavailable. It refines the
[requirement](../requirements/protonotary.md) and follows the proposed
[ADR](../decisions/adr-0001-protonotary.md); no implementation or API is
claimed.

## Intended implementation

1. Resolve and authorize exactly one realm for each realm-scoped request;
   reject missing, unknown or ambiguous selections.
2. Carry the authorized realm context through backend operations, including
   profile selection, storage, providers and policy evaluation.
3. Scope access to users, devices, providers, credentials and VLAN policies to
   that realm, including when identifiers overlap across realms. Reject
   cross-realm references rather than implicitly sharing resources.
4. Enforce these checks server-side for both admin and captive flows. Do not
   expose credentials in browser responses or logs.

Routing rules, persistence schema, API contracts and authorization details
remain to be specified. Implement tests for same-realm success, cross-realm
denial for each resource type, overlapping identifiers, multiple profiles,
ambiguous routing and secret redaction before claiming support.

Once Protonotary is available, review and migrate or reconcile this fallback
with the linked requirement and ADR in the agreed workflow, preserving
traceability. Do not assume a particular tool feature or migration command.
