# Version Control Workflow

This workspace uses Git at `/Users/Mix/Documents/Website`.

## Phase Checkpoint Rule

After each completed phase:

1. Review changed files.
2. Run the relevant verification command.
3. Commit the completed phase with a clear message.

## Commands

```bash
git status --short
git add .
git commit -m "phase: short description"
```

## Commit Message Examples

```bash
git commit -m "phase: add website builder agent team"
git commit -m "phase: implement homepage redesign"
git commit -m "phase: add campaign calculator"
git commit -m "fix: repair contact form validation"
git commit -m "qa: verify responsive layout"
```

## Notes

- Do not commit `.env` or local secrets.
- Build output, test reports, logs, and dependencies are ignored.
- Large brand PDFs are tracked locally by default. If this repo will be pushed to GitHub later, use Git LFS or move large binary source files outside Git history before the first remote push.
