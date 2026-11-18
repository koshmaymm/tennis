# apl

Two separate apps:

- `backend/` — Express, one endpoint: `GET /api/v1/test` (port 3001)
- `frontend/` — React (Vite), port 5173; `/api` is proxied to the backend

```bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```
