/** @type {import('stylelint').Config} */
module.exports = {
  extends: ["@wordpress/stylelint-config/scss"],
  rules: {
    "color-hex-length": "short",
    "selector-class-pattern": [
      "^[a-z][a-z0-9_-]*$",
      { resolveNestedSelectors: true },
    ],
  },
};
