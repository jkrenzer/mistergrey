// Configures JavaScript, TypeScript, Lit template, and HTML linting.
import js from "@eslint/js";
import html from "@html-eslint/eslint-plugin";
import prettier from "eslint-config-prettier";
import lit from "eslint-plugin-lit";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["coverage/**", "node_modules/**"] },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      lit.configs["flat/recommended"],
      prettier,
    ],
  },
  {
    files: ["**/*.html"],
    plugins: { html },
    language: "html/html",
    rules: {
      "html/require-doctype": "error",
      "html/require-lang": "error",
      "html/require-title": "error",
      "html/require-img-alt": "error",
      "html/require-closing-tags": "error",
      "html/no-duplicate-attrs": "error",
      "html/no-duplicate-id": "error",
    },
  },
);
