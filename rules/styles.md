---
paths:
  - "**/*.{scss,css}"
---

# Styles

- **Prefer fluid layouts.** Avoid changing the layout at breakpoints as much as possible. Let the content and the room there is decide, with wrapping, `minmax()`, `auto-fit`, `min()` and `clamp()`.
- **Components use named values, not raw ones.** Colors and font sizes come from the project's shared styles.
- **Font sizes are in `rem`,** so they follow the text size set in the browser.
- **Complex styles go in SCSS partials, mixins and functions.** Keep Tailwind-style helper classes to a minimum.
- **Hex colors are short and uppercase** (`#FFF`, `#C9A14A`), which is easier to read.
- **Where a check does not fit,** exempt that one line and give the reason in the same comment. The check stays on everywhere else.
