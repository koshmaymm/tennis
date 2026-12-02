---
paths:
  - "backend/src/controllers/**"
  - "backend/src/constants/**"
---

# Fetching external sites

- External base URLs and paths live only in `constants/urls.js`. Page sizes, cache TTLs and timeouts live in `constants/limits.js`.
- Every outbound `fetch`:
  - sets `signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)`;
  - sends `"User-Agent": "Mozilla/5.0"` and `"Accept-Language": "en"` headers;
  - is wrapped in `try/catch` that rethrows `new Error("<site> is unreachable")`;
  - checks `response.ok` and throws ``new Error(`<site> responded with ${response.status}`)``.
- Those `Error` messages are safe to show users. The controller sends them as-is with a 502: `res.status(502).json({ error: error.message });`
- Turning upstream HTML or JSON into our shape happens in pure functions (`parsePlayers`, `toPlayer`) with no I/O, separate from the fetch and the handler.
- Every player from every source has the same shape: `id` (string), `name`, `url`, `photo`, `rating`, `city`, `age`, `gender`, `tournaments`, `efficiency`. Use `null` when the source doesn't provide a field.
- Cache in module scope with an expiry from `limits.js` when the upstream response is large (see `ligasPlayersController.js`).
