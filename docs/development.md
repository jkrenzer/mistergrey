# Contributor and developer guide

## Stage 0 status

The goal is to establish a reproducible development workflow and document
boundaries before implementing the captive portal. The commands below set up
and check the Stage 0 scaffolding, not a working portal. A missing file or
command is a setup blocker, not a passing check.

## Setup and checks

Install Python 3.14, Poetry 2.3.3 or newer, and Node.js/npm. Older Poetry
releases have a path traversal advisory. The devcontainer installs Poetry
2.3.3. Deactivate any other active virtual environment before running these
commands from the repository root:

```sh
POETRY_VIRTUALENVS_IN_PROJECT=true poetry env use 3.14
POETRY_VIRTUALENVS_IN_PROJECT=true poetry install
npm --prefix frontend/admin ci
npm --prefix frontend/admin exec -- playwright install --with-deps chromium
.venv/bin/poe check
.venv/bin/poe docs
```

The Poetry environment is `.venv`; use its executables rather than relying on
a globally installed Python tool. `npm ci` uses the committed frontend lockfile
and should not update it. The `check` task covers formatting checks, linting,
type checks, and tests. Frontend tests using Playwright require Chromium and
platform dependencies. After `npm ci`, provision them with
`npm --prefix frontend/admin exec -- playwright install --with-deps chromium`,
or install the OS dependencies separately where elevated privileges are needed.
Report skipped checks and prerequisites explicitly.

Run `.venv/bin/poe coverage` for Python and frontend coverage, or
`.venv/bin/poe benchmark` for the Python benchmark suite. The Stage 0 smoke
benchmark is not a product performance baseline; see the
[benchmark plan](testing.md). Frontend coverage uses Playwright Chromium.

For changed-line Python coverage, `.venv/bin/poe coverage-changed` generates
`backend/coverage.xml` and requires at least 80% coverage of changed lines.
It compares against `origin/main` by default; set `COVERAGE_BASE` to an
available base ref when needed, for example:

```sh
COVERAGE_BASE=origin/main .venv/bin/poe coverage-changed
```

For frontend changed-line coverage, generate the LCOV report and run diff-cover
from the repository root against an available base ref:

```sh
npm --prefix frontend/admin run coverage
.venv/bin/diff-cover frontend/admin/coverage/lcov.info --compare-branch=origin/main --fail-under=80
```

CI compares both reports against the pull request base SHA and applies an 80%
changed-line threshold. Fetch the relevant base ref before running locally.

To install the repository's hooks and prepare their environments:

```sh
.venv/bin/prek install --prepare-hooks -t pre-commit -t commit-msg
```

The Commitizen configuration uses conventional commits and PEP 440 versions;
the root project version, backend manifest, and backend package version are
kept in sync on a version bump. Refresh the editable backend path entry with
`.venv/bin/poetry lock` after a bump, and include the updated lockfile in the
release changes.

## Documentation workflow

Sphinx with `myst-parser` reads Markdown sources from `docs/`. The
`.venv/bin/poe docs` task builds HTML and fails on warnings. Once Sphinx and
MyST are installed in the project environment, a direct build is:

```sh
.venv/bin/sphinx-build -W -b html docs docs/_build/html
```

Keep prose, headings, lists, links, tables, and code blocks in portable
Pandoc-compatible Markdown. Use ordinary relative links for navigation. The
Sphinx-only MyST `toctree` in `index.md` generates the documentation sidebar;
Pandoc will treat that fenced block as code rather than navigation, so remove
or filter it when producing a polished standalone export. For example, render
an individual prose page without altering its source:

```sh
pandoc -f markdown -t html5 -s docs/architecture.md -o docs/_build/architecture.html
```

Create `docs/_build` first if it does not exist. Cross-page links in a
single-page Pandoc export still point to Markdown sources; adjust links or use
a publication pipeline when combining pages. Pandoc is an optional export
tool, not a substitute for the Sphinx build.

## Changes and review

Start with a focused change and tests, preserve existing behavior, and update
related documentation. Record important design changes as ADRs, link them to
requirements and specifications, and identify unresolved questions. Do not
commit secrets, production data, or generated files. Follow the repository's
`AGENTS.md` and the [test plan](testing.md).
