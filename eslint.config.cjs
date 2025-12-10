const js = require("@eslint/js");
const globals = require("globals");
const security = require("eslint-plugin-security");
const securityNode = require("eslint-plugin-security-node");
const noSecrets = require("eslint-plugin-no-secrets");

module.exports = [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    ignores: ["node_modules/**"],
    languageOptions: {
      sourceType: "module",
      ecmaVersion: 2021,
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      security,
      "security-node": securityNode,
      "no-secrets": noSecrets,
    },
    rules: {
      // General JS quality
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],

      // Security plugin rules
      "security/detect-eval-with-expression": "error",
      "security/detect-non-literal-regexp": "warn",
      "security/detect-non-literal-fs-filename": "warn",
      "security/detect-unsafe-regex": "error",

      "security-node/detect-child-process": "error",
      "security-node/detect-crlf": "warn",
      "security-node/detect-improper-exception-handling": "warn",
      "security-node/detect-unhandled-async-errors": "warn",

      "no-secrets/no-secrets": [
        "error",
        {
          ignoreContent: ["dummyjson.com"],
        },
      ],
    },
  },
];