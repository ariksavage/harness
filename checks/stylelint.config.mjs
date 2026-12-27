// Copy to the project's root, then set the values below.
// Needs: stylelint, stylelint-config-standard-scss.

/** The styles of single components. */
const componentFiles = ["**/*.module.scss"]; // Angular: ["**/*.component.scss", "**/*.page.scss"]

/** Where colors get their names. Raw colors belong here and nowhere else. */
const colorFiles = ["**/_colors.scss"];

/** How class names are written. camelCase suits CSS modules, whose names are read from JavaScript. Set to null to keep the standard kebab-case. */
const classNames = { pattern: "^[a-z][a-zA-Z0-9]*$", message: "Class names are camelCase." };

// Uppercase hex colors are easier to read. The standard rules check their length but not their case.
const lowercaseHex = "/#(?=[0-9a-fA-F]*[a-f])[0-9a-fA-F]{3,8}\\b/";

// $color--ivory names a color. Components read what it is used for, such as --color-card.
const colorName = "/\\$color--/";
const valueMessage = (property, value) =>
  value.includes("$color--") ? `Use a variable for what the color is for, not its name: "${value}"` :
  value.includes("#") ? `Write hex colors in uppercase: "${value}"` : `Take the ${property} from a named value, not "${value}"`;

export default {
  extends: ["stylelint-config-standard-scss"],
  // Broken rules are reported, not blocked.
  defaultSeverity: "warning",
  ignoreFiles: ["**/node_modules/**", "**/dist/**", "**/.next/**"],
  rules: {
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": ["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch"],
    // A size in em is relative to the text around it, so only fixed sizes need a name.
    "declaration-property-value-disallowed-list": [
      { "/./": [lowercaseHex, colorName], "/^font(-size)?$/": ["/\\d(px|pt|rem)\\b/"] },
      { message: valueMessage },
    ],
    // Kebab-case, plus the double dash of a color's name.
    "scss/dollar-variable-pattern": ["^_?[a-z][a-z0-9]*(--?[a-z0-9]+)*$", { message: "Variable names are kebab-case." }],
  },
  overrides: [
    {
      files: componentFiles,
      rules: {
        ...(classNames && { "selector-class-pattern": [classNames.pattern, { message: classNames.message }] }),
        // What CSS modules and Angular add to CSS.
        "selector-pseudo-class-no-unknown": [true, { ignorePseudoClasses: ["global", "local", "host", "host-context"] }],
        "selector-pseudo-element-no-unknown": [true, { ignorePseudoElements: ["ng-deep"] }],
        "property-no-unknown": [true, { ignoreProperties: ["composes"] }],
      },
    },
    {
      files: colorFiles,
      rules: {
        "color-no-hex": null,
        "color-named": null,
        "function-disallowed-list": null,
        "declaration-property-value-disallowed-list": [{ "/./": [lowercaseHex] }, { message: valueMessage }],
      },
    },
  ],
};
