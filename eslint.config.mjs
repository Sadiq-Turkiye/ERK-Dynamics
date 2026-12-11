import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      // Static export serves pre-sized images directly; no Next image server exists.
      "@next/next/no-img-element": "off",
      // Unused code is checked here rather than with tsc's noUnusedLocals/Parameters,
      // which would also flag Next's generated .next/dev/types files.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { args: "all", argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "dist/**",
    "node_modules/**",
    "next-env.d.ts",
    "src/components/maps/worldMap.data.ts",
  ]),
]);
