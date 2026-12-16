/** @type {import("prettier").Config} */
const prettierConfig = {
  printWidth: 100,
  semi: true,
  singleQuote: false,
  jsxSingleQuote: false,
  quoteProps: "consistent",
  tabWidth: 2,
  useTabs: false,
  trailingComma: "es5",
  bracketSpacing: true,
  arrowParens: "always",
  endOfLine: "lf",
  overrides: [
    {
      files: ["*.json", "*.jsonc", "*.yml", "*.yaml"],
      options: {
        tabWidth: 2,
        singleQuote: false,
      },
    },
    {
      files: ["*.md"],
      options: {
        proseWrap: "preserve",
      },
    },
  ],
};

export default prettierConfig;
