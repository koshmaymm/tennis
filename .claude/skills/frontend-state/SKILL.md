---
name: frontend-state
description: Project rules for shared client state with Zustand stores in frontend/src/store. Use before creating or editing a store, or reading store state from a component.
---

# Frontend state (Zustand)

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
