/**
 * Checks SCSS: named colors and sizes, and the order of properties.
 *
 * Copy to the project's root with stylelint-property-order.mjs, then set the values below.
 * Needs: stylelint, stylelint-config-standard-scss, stylelint-order,
 * stylelint-value-no-unknown-custom-properties (6.1.1 for Stylelint 16 and 17).
 *
 * @author   Arik Savage
 * @since    2026-12-26
 * @modified 2026-12-30 by Arik Savage
 */
import { readFileSync } from "node:fs";
import propertyOrder from "./stylelint-property-order.mjs";

/** The styles of single components. */
const componentFiles = ["**/*.module.scss"]; // Angular: ["**/*.component.scss", "**/*.page.scss"]

/** One file per kind of element, with its variants grouped inside it: button { &.icon { } }. */
const elementFiles = ["**/styles/_{buttons,forms,tables}.scss"];

/** Where colors get their names. Raw colors belong here and nowhere else. */
const colorFiles = ["**/_colors.scss"];

/** The files that set CSS variables for the whole site, from the project's root. */
const variableFiles = ["src/styles.scss"];

/** CSS variables set from code, such as in a style attribute. */
const variablesFromCode = []; // Such as ["--pane-ms"]

/** How class names are written. camelCase suits CSS modules, whose names are read from JavaScript. Set to null to keep the standard kebab-case. */
const classNames = { pattern: "^[a-z][a-zA-Z0-9]*$", message: "Class names are camelCase." };

// Uppercase hex colors are easier to read. The standard rules check their length but not their case.
const lowercaseHex = "/#(?=[0-9a-fA-F]*[a-f])[0-9a-fA-F]{3,8}\\b/";

// $color--ivory names a color. Components read what it is used for, such as --color-card.
const colorName = "/\\$color--/";
// A transition of "all" also animates whatever is added later.
const unwantedValues = { "/^transition(-property)?$/": ["/\\ball\\b/"], "/^border(-(top|right|bottom|left))?$/": ["none"] };

const valueMessage = (property, value) =>
  property.startsWith("transition") ? `Name the properties to transition, not "all": "${value}"` :
  property.startsWith("border") && value === "none" ? `Write "${property}: 0", not "none"` :
  value.includes("$color--") ? `Use a variable for what the color is for, not its name: "${value}"` :
  value.includes("#") ? `Write hex colors in uppercase: "${value}"` : `Take the ${property} from a named value, not "${value}"`;

// The browser ignores a color whose variable does not exist, and says nothing.
// The add-on cannot read SCSS files, so this collects the names for it.
const namesIn = (file) => {
  const scss = readFileSync(new URL(file, import.meta.url), "utf8");
  return [...scss.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(([, name]) => name);
};
const siteVariables = [...variableFiles.flatMap(namesIn), ...variablesFromCode].map((name) => [name, "set"]);

export default {
  extends: ["stylelint-config-standard-scss"],
  plugins: ["stylelint-order", "stylelint-value-no-unknown-custom-properties"],
  // Broken rules are reported, not blocked.
  defaultSeverity: "warning",
  ignoreFiles: ["**/node_modules/**", "**/dist/**", "**/.next/**"],
  rules: {
    "order/properties-order": propertyOrder,
    // Variables and mixins first, so that a rule's own properties win over a mixin's.
    "order/order": [
      { type: "at-rule", name: "extend" },
      "dollar-variables",
      "custom-properties",
      { type: "at-rule", name: "include", hasBlock: false },
      "declarations",
      "rules",
    ],
    "declaration-no-important": true,
    "selector-max-id": 0,
    // div.card is tied to one element. input[type="radio"] is fine.
    "selector-no-qualifying-type": [true, { ignore: ["attribute"] }],
    "max-nesting-depth": 4,
    "at-rule-disallowed-list": ["debug"],
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": ["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch"],
    // A size in em is relative to the text around it, so only fixed sizes need a name.
    "declaration-property-value-disallowed-list": [
      { "/./": [lowercaseHex, colorName], "/^font(-size)?$/": ["/\\d(px|pt|rem)\\b/"], ...unwantedValues },
      { message: valueMessage },
    ],
    "csstools/value-no-unknown-custom-properties": [
      true,
      { importFrom: [{ "custom-properties": Object.fromEntries(siteVariables) }] },
    ],
    // Kebab-case, plus the double dash of a color's name.
    "scss/dollar-variable-pattern": ["^_?[a-z][a-z0-9]*(--?[a-z0-9]+)*$", { message: "Variable names are kebab-case." }],
  },
  overrides: [
    {
      files: elementFiles,
      rules: {
        "selector-no-qualifying-type": null,
      },
    },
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
