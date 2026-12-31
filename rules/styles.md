---
paths:
  - "**/*.{scss,css}"
---

# Styles

- **Prefer fluid layouts.** Avoid changing the layout at breakpoints as much as possible. Let the content and the room there is decide, with wrapping, `minmax()`, `auto-fit`, `min()` and `clamp()`.
- **Components use named values, not raw ones,** for colors and for fixed font sizes (`rem`, `px`). They come from the project's shared styles. A size in `em` needs no name: it is relative to the text around it.
- **Colors have three layers,** all SCSS variables in one shared file: a name for the color, roles, and uses. A use points to a role, so one change reaches everything, or straight to a color for a one-off. The uses then set CSS variables, and those are all a component reads. See the example below.
- **Prefer `em` to `rem` for font sizes.** Changing the size of one element then scales everything inside it and keeps the proportions. Nested sizes multiply, so set one on the element that holds the text, not on every wrapper around it.
- **Complex styles go in SCSS partials, mixins and functions.** Keep Tailwind-style helper classes to a minimum.
- **Each kind of element has its own file** in the shared styles: `_buttons.scss`, `_forms.scss`, `_tables.scss` and so on. Its variants are grouped inside it. A component's own file holds only what differs there, such as position and size. See the example below.
- **Properties go in one order:** display, content, position, flex, grid, size, padding, margin, border, background, effects, text, animation. A shorthand comes first and its parts follow in the shorthand's order. Sides run clockwise from the top. The full list is `checks/stylelint-property-order.mjs`.
- **Inside a rule:** variables, then mixins, then its own properties, then nested rules. Nest at most four deep.
- **In a component, select by class:** no element with a class (`.card`, not `div.card`). No ids anywhere.
- **No `!important`.** Fix the selector it is fighting.
- **Name what a transition changes,** never `all`. Write `border: 0`, not `none`.
- **Hex colors are short and uppercase** (`#FFF`, `#C9A14A`), which is easier to read.
- **Where a check does not fit,** exempt that one line and give the reason in the same comment. The check stays on everywhere else.

```scss
// 1. Names: what each color is. The double dash marks them; nothing outside this file uses them.
$color--ivory: #FBF6E6;
$color--forest-green: #1E5A36;

// 2. Roles
$color-primary: $color--forest-green;

// 3. Uses
$color-card: $color--ivory;
$color-card-border: $color-primary;

:root {
  --color-card: #{$color-card};
  --color-card-border: #{$color-card-border};
}

// In a component
.card {
  border: 1px solid var(--color-card-border);
  background: var(--color-card);
}
```

```scss
// _buttons.scss: every button, and its variants
button {
  &.icon {
    padding: .5em;
  }

  &.danger {
    background: var(--color-danger);
  }
}
```
