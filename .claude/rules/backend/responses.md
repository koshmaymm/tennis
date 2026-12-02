---
paths:
  - "backend/src/**"
---

# Backend responses

- Every response body is a JSON object, never a bare array or string: `{ players: [...] }`, not `[...]`.
- Errors are always `{ error: string }`, with a short message a user can read: `res.status(400).json({ error: "page must be a positive integer" });`
- Status codes:

  | Code | When | Where |
  |---|---|---|
  | 200 | Success | Controller |
  | 201 | A resource was created | Controller |
  | 400 | Invalid query or body | Validation middleware, never the controller |
  | 429 | Rate limit hit | `rateLimit` middleware |
  | 502 | An upstream site (ttwrating.com, ligas.io) is unreachable or fails | Controller |

- Tournament player endpoints are idempotent: adding a player that is already in the list, or removing one that isn't, is not an error. They always respond with the full list: `{ players: [...] }`.
- End the handler with `return` right after sending an error, so nothing else is sent.
