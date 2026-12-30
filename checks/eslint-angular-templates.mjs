// Checks Angular templates, in their own files and inside components: accessibility, and no behavior in the markup.
// Copy next to the project's eslint.config.mjs and add it to the exported list:
//   import angularTemplates from "./eslint-angular-templates.mjs";
//   export default [ /* the project's own */, ...angularTemplates ];
// With no other ESLint settings, it can be the project's eslint.config.mjs as it is.
// Needs: eslint, angular-eslint, typescript-eslint.
// If the project already sets "no-restricted-syntax" for templates, join the two lists: the later one replaces the earlier.
import angular from "angular-eslint";
import tseslint from "typescript-eslint";

/** Built files, and any code that is a repository of its own. */
const ignored = ["**/dist/**", "**/.angular/**"];

// Broken rules are reported, not blocked.
const asWarnings = (rules) =>
  Object.fromEntries(
    Object.entries(rules).map(([name, setting]) => {
      const [severity, ...options] = [setting].flat();
      return [name, [severity === "off" || severity === 0 ? "off" : "warn", ...options]];
    }),
  );

const accessibility = Object.assign({}, ...angular.configs.templateAccessibility.map((config) => config.rules));

export default [
  { ignores: ignored },
  {
    // Only so that templates written inside components are found.
    files: ["**/*.component.ts", "**/*.page.ts"],
    languageOptions: { parser: tseslint.parser },
    processor: angular.processInlineTemplates,
  },
  {
    files: ["**/*.html"],
    languageOptions: { parser: angular.templateParser },
    plugins: { "@angular-eslint/template": angular.templatePlugin },
    rules: {
      ...asWarnings(accessibility),
      "no-restricted-syntax": [
        "warn",
        {
          // Matches =, += and ??=, but not comparisons such as == or <=.
          selector: "BoundEvent Binary[operation=/^[^=!<>]*=$/]",
          message: "Do not assign inside an event handler in the markup. Call a method.",
        },
        {
          selector: "BoundEvent > ASTWithSource > Chain",
          message: "Move a handler with more than one statement into a method.",
        },
      ],
    },
  },
];
