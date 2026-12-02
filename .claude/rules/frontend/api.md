---
paths:
  - "frontend/src/**/*.ts"
  - "frontend/src/**/*.tsx"
---

# Frontend API calls

- All HTTP calls go through `apiGet`, `apiPost` and `apiDelete` from `frontend/src/api.ts`. Never call `fetch` directly elsewhere.
- Import them through the `api` alias: `import { apiGet } from 'api';`. Never with `../` chains.
- Paths passed to them are relative to `/api/v1`: `apiGet('/players?...')`. Build query strings with `URLSearchParams`.
- Only content pages (`components/pages/`) load data, either directly or through hooks defined in the same file. Atoms, molecules and organisms receive data and callbacks as props.
- Data loaded in `useEffect` uses an `ignore` flag set in the cleanup, so a late response from a stale request is dropped:
  ```tsx
  useEffect(() => {
    let ignore = false;
    apiGet<TFooResponse>('/foo')
      .then((data) => !ignore && setFoo(data))
      .catch((e: Error) => !ignore && setError(e.message));
    return () => {
      ignore = true;
    };
  }, []);
  ```
- Every request handles its error: show `e.message` to the user (e.g. through `Message`), never swallow it.
- Response types are named `T<Name>Response` and exported from the component that renders that data (`TPlayersResponse` in `organisms/PlayerSource`). They mirror the backend JSON exactly; see the `api-contract` rule.
- Server data lives in component state, never in Zustand stores.
