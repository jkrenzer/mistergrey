# Provisional requirement: strict realm isolation

**Status:** illustrative Markdown fallback while Protonotary, the documentation
and requirements workflow tool, is unavailable. This example does not claim
that realm isolation is implemented or that a decision has been approved.

## Requirement

The system must support multiple realms and profiles with strict isolation of
users, devices, providers, credentials and VLAN policies between realms. A
request must not read or use another realm's resources or authorization merely
because identifiers or profile names match.

## Acceptance criteria to validate

1. Requests resolve to exactly one authorized realm; unknown or ambiguous
   routing is rejected.
2. Each listed resource and VLAN decision is scoped to the selected realm;
   cross-realm access is denied even when identifiers overlap.
3. Multiple profiles within and across realms do not bypass realm boundaries.
4. Tests cover allowed same-realm access, denied cross-realm access, ambiguous
   routing, overlapping identifiers and credential redaction.

The provisional workflow is requirement → [ADR](../decisions/adr-0001-protonotary.md)
→ [implementation specification](../specs/protonotary.md). Once Protonotary
is available, revisit these documents, preserve their traceability and decisions
in the agreed workflow, and reconcile or replace the Markdown fallback. No
particular migration mechanism or tool command is assumed.
