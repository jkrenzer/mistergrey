# Plugin registration (proposed)

The system is intended to support Python backend integrations and TypeScript
admin UI extensions. The mechanisms below illustrate boundaries, not an
implemented or stable API. Plugin names, registry ownership, distribution names,
discovery, lifecycle, compatibility and trust policy remain open.

## Python

The first-party baseline is explicit registration: the core modules
`mistergrey.cli`, `mistergrey.api`, and `mistergrey.mcp` provide shared
infrastructure, and feature modules such as `mistergrey.accounts.cli`
contribute their functionality through explicit registration with the
appropriate core module. These names and registration interfaces are proposed;
they are not implemented yet.

Python package entry points are a possible future extension for separately
distributed plugins, not the primary first-party registration mechanism. An
installed distribution could advertise a named implementation in a
project-owned group for discovery, validation and explicit enablement.
Illustrative metadata only:

```toml
[project.entry-points."mistergrey.plugins"]
example = "example_plugin:plugin"
```

The group and object names are provisional. A future plugin contract must define
configuration, capabilities, version compatibility, errors, lifecycle,
credential handling, and authorization. Installed code is trusted executable
code, not a security sandbox; enabling an unknown package is not safe.

## TypeScript

A candidate frontend mechanism is typed, explicit registration using public
package exports, rather than imports from internal source paths. Illustrative
type and registration signatures:

```ts
// Illustrative only: these packages, exports and types do not exist yet.
import { accountsPlugin } from '@mistergrey/accounts';

export interface AdminPlugin {
  id: string;
  register(context: AdminPluginContext): void;
}

export interface AdminPluginContext {
  addRoute(path: string, render: () => HTMLElement): void;
}

export function registerPlugins(plugins: readonly AdminPlugin[]): void {
  // The host validates plugins and invokes their registration callbacks.
}

registerPlugins([accountsPlugin]);
```

The application should validate identifiers and compatibility and render only
enabled, authorized extensions. A UI plugin must not be relied on for
authorization; the backend enforces it. Whether extensions are built in,
distributed separately, or loaded at runtime is undecided. The signature and
package names are examples, not a finalized API or distribution decision.

Both sides need versioned contract tests and a documented rollout and removal
process before third-party integrations can be supported.
