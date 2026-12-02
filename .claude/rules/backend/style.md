---
paths:
  - "backend/**/*.js"
---

# Backend code style

The backend has no linter, so keep this style by hand. It differs from the frontend on purpose; don't copy frontend formatting here.

- Double quotes for strings, 4-space indentation, semicolons, trailing commas in multi-line lists.
- Functions are arrow functions assigned to a `const`, never `function` declarations.
- Relative imports include the `.js` extension.
- No `console.log` in middlewares or controllers; request logging goes through `requestLogger`.
- After a change, run `node --check <file>` on each edited file.
