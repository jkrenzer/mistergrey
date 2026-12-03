// Verifies HTML and Lit markup rules remain active in the ESLint configuration.
import assert from "node:assert/strict";
import { ESLint } from "eslint";

const eslint = new ESLint();
const cases = [
  {
    filePath: "fixtures/smoke.html",
    source:
      '<!doctype html><html lang="en"><head><title>Test</title></head><body><img src="x"></body></html>',
    ruleId: "html/require-img-alt",
  },
  {
    filePath: "src/lint-smoke.ts",
    source:
      'import { html } from "lit"; export const view = html`<p class="a" class="b"></p>`;',
    ruleId: "lit/no-duplicate-template-bindings",
  },
];

for (const { filePath, source, ruleId } of cases) {
  const [result] = await eslint.lintText(source, { filePath });
  assert.ok(
    result.messages.some((message) => message.ruleId === ruleId),
    `Expected ${ruleId} to report an error in ${filePath}`,
  );
}
