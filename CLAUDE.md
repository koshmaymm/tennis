# Project rules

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

- `pages/` means content pages in `components/pages/`; `routes/` means the route entry folders in `src/pages/`.
- Aliases are defined twice and must stay in sync: `paths` in `frontend/tsconfig.json` (for TypeScript) and `resolve.alias` in `frontend/vite.config.ts` (for the bundler).
- Relative imports are only for files in the same folder: `import './index.css';`

## State (Zustand)
- Shared client state uses Zustand. Stores live in `frontend/src/store/`, one file per store, named after its domain in camelCase (`counter.ts`, `todos.ts`).
- Each store exports one hook, `use<Name>Store`, created with `create<T<Name>State>()(...)`. The `T<Name>State` type lists both values and actions.
- `store/index.ts` re-exports every store hook. Components import only from there: `import { useCounterStore } from 'store';`
- No Provider: Zustand stores are plain hooks, so nothing is added to `App.tsx` or `main.tsx`.
- Read one value per selector: `const count = useCounterStore((state) => state.count);`. Don't call `useCounterStore()` without a selector; that re-renders on every change.
- Selectors return state as stored. Don't return new arrays or objects from a selector (`(state) => state.todos.filter(...)`): that re-renders forever. Select the raw value and derive in the component.
- State that must survive a reload uses the `persist` middleware from `zustand/middleware`, with a unique `name` (its localStorage key). See `store/todos.ts`.
- Export types that components need (such as `TTodo`) from `store/index.ts` too.
- Atoms stay presentational and never read stores. Molecules and up may.
- Server data (API responses) is not stored in Zustand.

## Component folders
- Every component is a folder named after the component in PascalCase: `components/atoms/Title/`.
- A component folder contains `index.tsx` and, optionally, `index.css`. No other files.
- Import components by folder through an alias: `import Title from 'atoms/Title';`

## Routes
- Each route is a folder in `frontend/src/pages/`, named `<Name>Page` (`HomePage`, `AboutPage`).
- A page folder contains `index.tsx` and, optionally, `index.css`. No other files.
- `index.tsx` only imports its content page (plus `index.css` if present), wraps it in a `<Name>Page` arrow component and default-exports it, nothing else:
  ```tsx
  import Home from 'pages/Home';

  const HomePage = () => <Home />;

  export default HomePage;
  ```
- With page styles, import the CSS file for its side effect (keep the `.css` extension) and put the page block class on one wrapper element:
  ```tsx
  import Home from 'pages/Home';
  import './index.css';

  const HomePage = () => (
    <div className="home-page">
      <Home />
    </div>
  );

  export default HomePage;
  ```
- Import routes by folder through the alias: `import HomePage from 'routes/HomePage';`

## Styles
- Plain `.css` files only. No CSS Modules (`.module.css`), no CSS-in-JS.
- Class names follow BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Lowercase kebab-case words.
- Each `index.css` defines exactly one block, named after its folder in kebab-case: `Title` → `title`, `NavLink` → `nav-link`, `HomePage` → `home-page`.
- A component uses only its own block's classes. It never styles another component's elements. Spacing between children belongs to the parent's block (`gap`), not to the children.
- Style by class only: no element selectors (`.home-page h1`), no IDs, no nesting deeper than one class.
- Global styles (reset, `body` font and color) live only in `frontend/src/index.css` and `frontend/src/reset.css`.
- Colors, radii, shadows, page widths and the font family are CSS variables defined in `:root` in `frontend/src/index.css` (`--color-*`, `--radius-*`, `--shadow-*`, `--page-width*`, `--font-family`). Component CSS uses `var(...)`, never raw hex/rgb values; add a new variable there when a new color is needed.

## Backend (Express)
- The backend lives in `backend/src/` and is plain JavaScript ES modules (`"type": "module"`). Relative imports include the `.js` extension: `import router from './routes/index.js';`
- Requests flow through these layers:

  | Layer | Location | What goes there |
  |---|---|---|
  | Root router | `backend/src/routes/index.js` | Applies the global middlewares, then mounts sub-routers by path: `router.use('/hello', helloRouter);` |
  | Sub-routers | `backend/src/routes/<resource>.js` | One `Router()` per resource: applies its own middleware, then maps methods and paths to controller functions. No handler logic. |
  | Middlewares | `backend/src/middlewares/<name>.js` | One middleware per file, a named export in camelCase matching the file name: `requestId.js` → `export const requestId = (req, res, next) => { ... };` |
  | Controllers | `backend/src/controllers/<resource>Controller.js` | Named-exported handler functions `(req, res) => { ... }`, named verb + resource: `getHello`, `createTodo`. |

- `backend/src/index.js` creates the app and mounts the root router once at `/api/v1`. Routes are never defined there.
- Global middlewares are registered in `routes/index.js` with `router.use(...)` above all sub-router mounts, in this order: `requestId`, `requestLogger`, `cors`. `requestLogger` wraps `morgan`; log through it, not with `console.log` in handlers.
- Each sub-router registers its middleware with `router.use(...)` above its routes: `test` → `rateLimit`, `health` → `noCache`, `hello` → `validateName`.
- Shared constants (regex patterns, limits) live in `backend/src/constants/`, grouped by kind (`patterns.js`), as named exports in UPPER_SNAKE_CASE: `export const NAME_PATTERN = ...;`. Don't define them inline in middlewares or controllers.
- A middleware either calls `next()` or ends the response (`res.status(...).json(...)` followed by `return`), never both.
- Sub-router paths are relative to their mount point: in `routes/hello.js`, `router.get('/', getHello)` serves `GET /api/v1/hello`.
- `middlewares/index.js` re-exports every middleware. Routers import middlewares only from there: `import { noCache } from '../middlewares/index.js';`
- `controllers/index.js` re-exports every controller function. Sub-routers import controllers only from there: `import { getHello } from '../controllers/index.js';`
- Adding a resource: create `controllers/<resource>Controller.js`, re-export its handlers from `controllers/index.js`, create `routes/<resource>.js` that imports them (plus any middleware from `middlewares/`), then mount it in `routes/index.js`.
