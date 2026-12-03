# Admin frontend (Stage 0)

This standalone package contains only a Lit smoke component and browser tests.
It requires Node.js ^22.13.0, ^24.0.0, or >=26.0.0.

```sh
npm ci
npx playwright install chromium
npm run lint
npm run format:check
npm run typecheck
npm test
npm run coverage
```

Linting checks HTML files and Lit templates and verifies both rule sets with
negative smoke cases; `npm run format` applies Prettier formatting to both.
Tests normally use Playwright's installed Chromium. To use an existing compatible
Chromium instead, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable
path before running tests or coverage.

Coverage enforces 80% branch and line thresholds and writes `coverage/lcov.info`
under this package. Its source paths are relative to the repository root for
diff-cover.
