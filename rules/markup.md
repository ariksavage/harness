---
paths:
  - "**/*.{tsx,jsx,html,vue,twig}"
  - "**/*.component.ts"
---

# Markup and event handlers

- **No complex behavior in the markup.** A handler there makes one call. Anything longer is a named function.
- **Never assign in the markup.**
- **Name a handler for what it does** (`removeLink`), not for the event (`handleClick`).

| | Fine | Not |
|---|---|---|
| React | `onClick={() => setEditing(true)}` | `onClick={() => editing = true}` |
| React | `onClick={save}` | `onClick={() => { save(); close(); }}` |
| Angular | `(click)="startEditing()"` | `(click)="editing = true"` |
| Angular | `(click)="save()"` | `(click)="save(); close()"` |

- **Semantic elements first:** a `button` for an action, an `a` for a link, a `label` for every field.
- **Hide a backdrop from screen readers** (`aria-hidden="true"`). Clicking it is never the only way to close what is in front of it: there is also a button, and Escape.
- **No inline styles.** A value worked out at run time can be passed as a CSS custom property.
