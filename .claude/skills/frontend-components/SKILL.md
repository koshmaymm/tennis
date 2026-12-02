---
name: frontend-components
description: Project rules for frontend TypeScript, React components, atomic design levels, component folders and import aliases. Use before creating, moving or editing any file in frontend/src, or when adding an import alias.
---

# Frontend components

## TypeScript
- The frontend is TypeScript only: `.ts` for plain code, `.tsx` for anything with JSX. No `.js`/`.jsx` files, including configs.
- Import TypeScript modules without file extensions: `import Home from 'pages/Home';`
- `npm run typecheck` runs `tsc`; `npm run build` type-checks before building.
- Type aliases are PascalCase with a `T` prefix: `TTodo`, `TButtonProps`, `TTodosState`.
- Interfaces are PascalCase with an `I` prefix: `IUser`.
- Both naming rules are enforced by ESLint (`@typescript-eslint/naming-convention`).

## React
- Define components as arrow functions assigned to a const, never with the `function` keyword:
  ```tsx
  const Message = () => { ... };
  export default Message;
  ```
- Enforced by ESLint (`react/function-component-definition`). Run `npm run lint` in `frontend/`.

## Atomic design
UI is split into atomic design levels. Each level may import only from the levels above it in this list:

| Level | Folder | What goes there | Examples |
|---|---|---|---|
| Atoms | `frontend/src/components/atoms/` | Smallest pieces, no other components inside | `Title`, `Message`, `NavLink`, `Button`, `Input` |
| Molecules | `frontend/src/components/molecules/` | Small groups of atoms | `Nav`, `Counter`, `TodoForm`, `TodoItem` |
| Organisms | `frontend/src/components/organisms/` | Page sections built from molecules and atoms | `Header`, `TodoList` |
| Pages (content) | `frontend/src/components/pages/` | A page's full content and data loading | `Home`, `About` |
| Routes | `frontend/src/pages/` | Route entry points, each wrapping exactly one content page | `HomePage`, `AboutPage` |

- Shared organisms used outside a page (such as `Header` in `router/Router.tsx`) are imported directly: `import Header from 'organisms/Header';`

## Component folders
- Every component is a folder named after the component in PascalCase: `components/atoms/Title/`.
- A component folder contains `index.tsx` and, optionally, `index.css`. No other files.
- Import components by folder through an alias: `import Title from 'atoms/Title';`

## Import aliases
- Import across folders with these aliases, never with `../` chains:

  | Alias | Folder |
  |---|---|
  | `atoms/*` | `frontend/src/components/atoms/*` |
  | `molecules/*` | `frontend/src/components/molecules/*` |
  | `organisms/*` | `frontend/src/components/organisms/*` |
  | `pages/*` | `frontend/src/components/pages/*` |
  | `routes/*` | `frontend/src/pages/*` |
  | `store` | `frontend/src/store` (its `index.ts`) |
  | `api` | `frontend/src/api.ts` |

- `pages/` means content pages in `components/pages/`; `routes/` means the route entry folders in `src/pages/`.
- Aliases are defined twice and must stay in sync: `paths` in `frontend/tsconfig.json` (for TypeScript) and `resolve.alias` in `frontend/vite.config.ts` (for the bundler).
- Relative imports are only for files in the same folder: `import './index.css';`
