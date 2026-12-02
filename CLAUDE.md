# Project rules

- `frontend/`: React + TypeScript (Vite), Zustand for client state. Run `npm run lint` and `npm run typecheck` in `frontend/` after changes.
- `backend/`: Express, plain JavaScript ES modules, mounted at `/api/v1`.

Short always-on rules live in `.claude/rules/` (path-scoped ones load automatically for matching files). Detailed conventions live in project skills under `.claude/skills/`. Load the matching skill before editing that area:

| Skill | Covers |
|---|---|
| `frontend-components` | TypeScript, React arrow components, atomic design levels, component folders, import aliases |
| `frontend-routes` | Route entry folders in `frontend/src/pages/` |
| `frontend-styles` | Plain CSS, BEM, CSS variables |
| `frontend-state` | Zustand stores and selectors |
| `backend-express` | Routers, middlewares, controllers, constants |
