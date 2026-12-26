---
paths:
  - "**/*.{scss,css}"
---

# Styles

- **Prefer fluid layouts.** Avoid changing the layout at breakpoints as much as possible. Let the content and the room there is decide, with wrapping, `minmax()`, `auto-fit`, `min()` and `clamp()`.
- **Components use named values, not raw ones,** for colors and for fixed font sizes (`rem`, `px`). They come from the project's shared styles. A size in `em` needs no name: it is relative to the text around it.
- **Prefer `em` to `rem` for font sizes.** Changing the size of one element then scales everything inside it and keeps the proportions. Nested sizes multiply, so set one on the element that holds the text, not on every wrapper around it.
- **Complex styles go in SCSS partials, mixins and functions.** Keep Tailwind-style helper classes to a minimum.
- **Hex colors are short and uppercase** (`#FFF`, `#C9A14A`), which is easier to read.
- **Where a check does not fit,** exempt that one line and give the reason in the same comment. The check stays on everywhere else.
