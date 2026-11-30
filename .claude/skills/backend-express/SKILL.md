---
name: backend-express
description: Project rules for the Express backend in backend/src (routers, middlewares, controllers, constants). Use before adding or editing any backend route, middleware, controller or constant.
---

# Backend (Express)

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

## Adding a resource
1. Create `controllers/<resource>Controller.js`.
2. Re-export its handlers from `controllers/index.js`.
3. Create `routes/<resource>.js` that imports them (plus any middleware from `middlewares/index.js`).
4. Mount it in `routes/index.js`.
