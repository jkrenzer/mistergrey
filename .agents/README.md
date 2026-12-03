# Shared agent and contributor instructions

These instructions apply to people and automated contributors. They are
vendor-neutral and provisional until the project adopts a formal process.
Shared agent templates are currently unavailable; do not assume any external
template or provider-specific configuration is present.

- Treat this repository as Stage 0: distinguish implemented behavior from
  proposals, and do not invent working commands, benchmarks, compatibility, or
  security guarantees.
- Keep changes focused, preserve existing behavior, and document user-visible
  changes. Follow the established Python, TypeScript, and FreeRADIUS conventions
  once they exist.
- Use the committed lockfiles and project tasks rather than ad hoc dependency
  or formatting changes. Do not commit credentials, private customer data, or
  generated documentation output.
- Run the smallest relevant checks, then broader checks when warranted; report
  what ran and any blockers. Document architecture decisions and contract changes
  with their rationale, alternatives, and migration implications.
- Treat authentication, authorization, network access, VLANs, secrets, and
  failure behavior as security-sensitive. Avoid logging credentials or exposing
  private identity data; test failure and recovery paths.
- Do not assume unresolved choices in
  [open decisions](../docs/decisions/open-decisions.md) are settled.
- Follow instructions nearer to the files being changed when they are compatible
  with these repository-wide instructions.
