---
paths:
  - "frontend/**"
---

# Verify frontend changes

- After any change in `frontend/`, run `npm run lint` and `npm run typecheck` in `frontend/` (or `npm --prefix frontend run lint` / `typecheck` from the root).
- Fix every error before finishing. Don't silence rules with `eslint-disable` or `@ts-ignore` / `@ts-expect-error`, and don't loosen `tsconfig.json` or `eslint.config.ts` to make a check pass.
