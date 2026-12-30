# Comments

- **Use docblocks (`/** ... */`)** wherever the language has them: for files, classes, functions and properties. In SCSS that means files, mixins and functions. A note inside a function's body stays a `//` comment.
- **A file starts with a docblock** that says what it is for, who made it, and when it was created and last modified.
- **Update `@modified` with every edit** to a file. It names the person whose commit it is, not Claude. Leave `@since` alone.
- **Add a missing file docblock when a file is next changed,** not all at once. Take the created date from git: `git log --follow --diff-filter=A --format=%as -- <file>`.
- **Names only, no email addresses.** The repository may be public.
- **Say why, not what.** Where the language has types, do not repeat them in the docblock.

```ts
/**
 * Shows a page's tour on the first visit.
 *
 * @author   Arik Savage
 * @since    2026-11-30
 * @modified 2026-12-30 by Arik Savage
 */
```
