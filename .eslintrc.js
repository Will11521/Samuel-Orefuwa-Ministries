const { vitest } = require("globals");

module.exports = {
  root: true,
  extends: ["next/core-web-vitals", "next/typescript"],
  ignorePatterns: [".next", "out", "build"],
  rules: {
    "@next/next/no-img-element": "off",
  },
  overrides: [
    {
      files: ["**/*.test.{ts,tsx}"],
      globals: vitest,
    },
  ],
};
