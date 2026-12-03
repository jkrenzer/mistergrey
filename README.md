# mistergrey

mistergrey is a planned Python, TypeScript, and FreeRADIUS-based captive portal
for configurable login and VLAN assignment. This repository is at **Stage 0**:
the architecture, interfaces, names, and deployment choices are proposals, not
implemented features or production guarantees.

## Contributing and local setup

The target development environment is Python 3.14, Poetry **2.3.3 or newer**,
Node.js/npm, and Pandoc for optional document export. Older Poetry releases
have a path traversal advisory. The devcontainer installs Poetry 2.3.3;
otherwise, install Python 3.14 and a suitable Poetry release separately. From
the repository root, deactivate any other active virtual environment before
running:

```sh
POETRY_VIRTUALENVS_IN_PROJECT=true poetry env use 3.14
POETRY_VIRTUALENVS_IN_PROJECT=true poetry install
npm --prefix frontend/admin ci
npm --prefix frontend/admin exec -- playwright install --with-deps chromium
.venv/bin/poe check
.venv/bin/poe docs
```

These commands set up and check the Stage 0 scaffolding, not an implemented
portal. `npm ci` requires the committed frontend lockfile. Frontend browser
tests require the Playwright Chromium browser and its system dependencies.
The installation command above may require elevated privileges; consult
Playwright's platform instructions if system dependencies must be installed
separately.

The documentation sources are Markdown under [`docs/`](docs/index.md), built
with Sphinx and MyST. See the [developer guide](docs/development.md) for the
workflow, test strategy, and Pandoc export notes, and the
[architecture](docs/architecture.md) for planned component boundaries and open
decisions. Changes should follow [AGENTS.md](AGENTS.md); agent-specific notes
are in [`.agents/`](.agents/README.md).

## Repository layout

- `backend/` — Python package, tests, and benchmark scaffolding.
- `frontend/admin/` — TypeScript admin package and browser-test scaffolding.
- `docs/` — Markdown documentation and Sphinx configuration.
- `.github/workflows/` — CI checks.
- `.devcontainer/` — development container configuration.
- `AGENTS.md` and `.agents/` — contributor and agent guidance.
- `pyproject.toml` and `poetry.lock` — Python development dependencies and Poe
  tasks; `frontend/admin/package-lock.json` locks frontend dependencies.

Proposed later-stage locations (not created yet) are:

- `frontend/portal/` — captive portal frontend.
- `containers/radius/` — FreeRADIUS container configuration.
- `homeassistant/app/` and `homeassistant/integration/` — potential Home
  Assistant app/add-on and separate custom integration.
- `cli/` and `mcp/` — command-line and MCP component locations.

The proposed core Python modules `mistergrey.cli`, `mistergrey.api`, and
`mistergrey.mcp` would provide shared infrastructure for feature modules and
the backend as appropriate; package layout and public contracts remain to be
decided. See [plugin registration](docs/plugins.md).

## Project status

There is no declared license yet. Do not assume a license or that the proposed
Python distribution, plugin registry, API, or deployment names are final. See
[open decisions](docs/decisions/open-decisions.md).

## Stage 1 hand-off

Stage 0 establishes tooling and records proposed constraints; it does not
implement the portal. The first Stage 1 task is to specify and test the core
realm/profile model and strict isolation boundaries before implementing
realm-scoped authentication, policies, or integrations. Resolve relevant
[open decisions](docs/decisions/open-decisions.md), write the contracts and
acceptance tests, and record any changes to the architecture.
