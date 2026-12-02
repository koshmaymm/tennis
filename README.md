# apl

Two separate apps:

- `backend/` — Express, port 3001, all endpoints under `/api/v1`
- `frontend/` — React (Vite), port 5173; `/api` is proxied to the backend

```bash
npm run install:all
npm run dev
```

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/test` | Test message (rate limited) |
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/hello?name=` | Greeting |
| GET | `/api/v1/players?search=&page=` | Search players on ttwrating.com |
| GET | `/api/v1/players/ligas?search=&page=` | Search the UTTF ranking on ligas.io |
| GET | `/api/v1/tournament/players` | List tournament players |
| POST | `/api/v1/tournament/players` | Add a player (body: player object) |
| DELETE | `/api/v1/tournament/players?url=` | Remove a player by url |

Errors are returned as `{ "error": "..." }`.
