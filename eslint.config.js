import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  {
    ignores: ["dist/", ".astro/", "node_modules/", "public/"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs["flat/recommended"],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "astro/jsx-a11y/alt-text": "warn",
      "astro/jsx-a11y/anchor-is-valid": "warn",
      "astro/jsx-a11y/aria-props": "warn",
      "astro/jsx-a11y/label-has-associated-control": "warn",
      "astro/jsx-a11y/no-aria-hidden-on-focusable": "warn",
      "astro/jsx-a11y/tabindex-no-positive": "warn",
    },
  },
  {
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: [".astro"],
        sourceType: "module",
      },
    },
  },
];
