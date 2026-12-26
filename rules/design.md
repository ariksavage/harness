# Design

- **Pattern library early.** Build one page with every common element (type, buttons, fields) on the project's global styles, and design them there together before using them in complex places. Components then hold only what differs.
- **No off-the-shelf look.** No Angular Material and no stock React themes. Libraries that bring behavior and no looks are fine once the user approves the one in question.
- **The user designs.** Offer options for color, type, spacing and component styles. Do not settle them alone.
- **Accessibility is required:** semantic elements first, ARIA attributes only where those are not enough. Everything works from the keyboard, and shows where the focus is.

# Structure

- **Small, discrete files** in the source, since they are compiled into a build anyway.
- **Share repeated code at about the third copy,** sooner or later depending on how complex it is.
- **Keep style and behavior out of structure.**
