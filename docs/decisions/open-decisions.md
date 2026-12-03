# Open decisions

These questions are intentionally unresolved; examples and names elsewhere
are placeholders, not decisions.

| Area | Decision needed |
| --- | --- |
| License | Choose and add a license, including contribution and dependency implications. |
| Plugin registry | Ownership, identifiers, discovery, publication, approval, trust, and compatibility policy for Python and TypeScript plugins. |
| Distribution names | Confirm project, package, container, registry, and frontend distribution names and check availability before publication. |
| Registry destinations | Choose whether Python distributions go to PyPI or a private package index, TypeScript packages to npm or a private registry, and container images to an OCI registry; decide ownership, access, publishing and promotion for each. No destination is approved yet. |
| Artifact versioning | Use PEP 440 for Python distributions and SemVer for non-Python artifacts, including TypeScript packages, container releases and APIs. Define coordinated release and prerelease mapping where formats differ. |
| Home Assistant delivery | Decide whether and how to deliver a Home Assistant app/add-on and a separate custom integration, including their responsibilities, installation and lifecycle. |
| High availability | Define deployment topology, shared state and consistency, failure behavior, recovery, upgrades and operating requirements. |
| UniFi and EAP | Determine supported device/firmware and EAP methods, certificates, portal limitations, VLAN mapping and interoperability test hardware. |
| Realm routing and versioned API | Specify realm selection and precedence, tenant isolation, API paths and versions, authentication, compatibility, and deprecation/migration. |
| State and privacy | Specify the persistence interface and future backend support, data model, retention, deletion, audit and backup policy; SQLite is the initial backend. |
| Benchmark targets | Establish measurement environment and accepted performance and availability thresholds from baseline results. |

Record a decision in an ADR with context, alternatives, consequences, and
links to the affected requirement and specification. Revisit the
[provisional realm isolation ADR](adr-0001-protonotary.md) and its linked
Markdown fallback when the Protonotary workflow tool becomes available.
