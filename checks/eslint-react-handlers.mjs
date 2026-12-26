// Copy next to the project's eslint.config.mjs and add it to the exported list:
//   import reactHandlers from "./eslint-react-handlers.mjs";
//   export default [ /* the project's own */, reactHandlers ];
// If the project already sets "no-restricted-syntax", join the two lists: the later one replaces the earlier.

const inlineHandler = "JSXAttribute[name.name=/^on[A-Z]/] > JSXExpressionContainer > ArrowFunctionExpression";
const noAssignment = "Do not assign inside an event handler in the markup. Call a named function.";

export default {
  files: ["**/*.{jsx,tsx}"],
  rules: {
    "no-restricted-syntax": [
      "warn",
      { selector: `${inlineHandler} > AssignmentExpression.body`, message: noAssignment },
      { selector: `${inlineHandler} > BlockStatement > ExpressionStatement > AssignmentExpression`, message: noAssignment },
      {
        selector: `${inlineHandler} > BlockStatement > :nth-child(2)`,
        message: "Move a handler with more than one statement into a named function.",
      },
    ],
  },
};
