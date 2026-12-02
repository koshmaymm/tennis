# API contract

- The backend's JSON and the frontend's `T<Name>Response` / `TPlayer` types describe the same data. When one side changes a request or response shape, update the other side in the same change.
- Field types must match exactly: if the frontend says `id: string`, the backend sends a string, not a number.
- When adding, removing or renaming an endpoint, update the endpoint list in `README.md`.
