import js from "@eslint/js";
import parser from "@typescript-eslint/parser";
import ts from "@typescript-eslint/eslint-plugin";

export default [
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  {
    files: ["**/*.mjs"],
    rules: js.configs.recommended.rules,
    languageOptions: {
      globals: Object.fromEntries([
        "AbortSignal", "Buffer", "DOMException", "Request", "Response", "TextDecoder",
        "URL", "URLSearchParams", "console", "fetch", "process", "setTimeout",
      ].map(name => [name, "readonly"])),
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { parser },
    plugins: { "@typescript-eslint": ts },
    rules: {
      ...js.configs.recommended.rules,
      "no-undef": "off",
      "no-unused-vars": "off",
      "no-empty": ["error", { allowEmptyCatch: true }],
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
];
