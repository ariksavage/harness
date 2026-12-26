# Applying the harness to a project

For Claude and the user to follow together. The rules load by themselves once they are linked (see the README). This is about the checks, and about where a project and the rules disagree.

A project adopts what suits it. **The user decides every conflict, one at a time.**

## 1. Look, without changing anything

- Read the project's `CLAUDE.md`, `README`, `.editorconfig` and lint settings. If it says Claude writes no code there, stop and ask.
- Note the stack, the package manager, the versions of ESLint and Stylelint, and which files hold the shared styles.
- Check that there is no unfinished work, and find the branch new work starts from.
- List where the project and the rules disagree, and which checks fit. Propose a plan and wait for a yes.

## 2. Add the checks on a test branch

- Start a branch such as `chore/harness`. Nothing is merged until the user says so.
- Copy only the files that fit from `checks/`. Merge them into settings the project already has; do not replace those.
- Where a project has rules of its own, keep them as errors and add the harness's as warnings. Leave out shared code that has its own repository.
- Use the project's own package manager, and versions that suit what it already runs.
- Add a `lint` script if there is none. Everything warns and nothing blocks.
- Commit this alone, before fixing anything.

## 3. Count

Run the checks and group the warnings by rule: how many, in which files, and one real example of each. Do not fix anything yet, and do not run `--fix`.

## 4. Decide, one rule at a time

For each group, most telling first, show the example and offer:

| Choice | When |
|---|---|
| **Fix the code** | The rule is right here |
| **Exempt the line,** with a reason | The rule is right, but not on this line |
| **Change it for this project** | The project has a good convention of its own |
| **Change the harness** | The rule is wrong, or not as general as it seemed |

Recommend one and wait. Then make that one change, run the project's own tests, and commit it alone.

- **When a change should not be visible, prove it.** Build before and after, and compare the styles. File names hold a hash that changes, so leave those out.
- **Read what an automatic fix did** before keeping it. Sorting properties can move one below others that it then overrides.

## 5. Record

- Write what this project does differently, and why, in its `CLAUDE.md`. A project's own instructions come first.
- Make changes to the harness in this repository, so the next project gets them.
