import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

// The React Compiler rules in react-hooks v7 (set-state-in-effect, refs,
// purity, ...) flag patterns that work today but need logic changes to fix.
// They stay visible as warnings; tighten them to errors incrementally, the
// same way as tsconfig "strict". rules-of-hooks stays an error.
const reactCompilerRulesAsWarnings = Object.fromEntries(
  Object.keys(reactHooks.configs.flat.recommended.rules)
    .filter(
      (rule) =>
        rule !== "react-hooks/rules-of-hooks" &&
        rule !== "react-hooks/exhaustive-deps",
    )
    .map((rule) => [rule, "warn"]),
);

const unusedVars = [
  "error",
  { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrors: "none" },
];

export default defineConfig([
  globalIgnores(["dist", "dev-dist", "coverage"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    rules: {
      ...reactCompilerRulesAsWarnings,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "@typescript-eslint/no-unused-vars": unusedVars,
    },
  },
  {
    files: ["vite.config.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: { globals: globals.node },
    rules: { "@typescript-eslint/no-unused-vars": unusedVars },
  },
  {
    files: ["tools/**/*.mjs"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
    rules: { "no-unused-vars": unusedVars },
  },
]);
