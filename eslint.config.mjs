import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";
import prettier from "eslint-config-prettier/flat";

// Os testes acessam o servidor e o banco de verdade (veja o AGENTS.md).
const SEM_MOCKS = "Não use mocks: teste o servidor e o banco de verdade.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["tests/**/*.test.js"],
  },
  {
    // Inclui os arquivos de apoio, que também poderiam criar mocks.
    files: ["tests/**/*.js"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: SEM_MOCKS,
          doMock: SEM_MOCKS,
          importMock: SEM_MOCKS,
          mockObject: SEM_MOCKS,
          fn: SEM_MOCKS,
          spyOn: SEM_MOCKS,
          stubGlobal: SEM_MOCKS,
          stubEnv: SEM_MOCKS,
          useFakeTimers: SEM_MOCKS,
          setSystemTime: SEM_MOCKS,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
