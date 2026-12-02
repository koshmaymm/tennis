# Secrets and environment

- Never read, print or commit `.env` files. Reading them is blocked in `.claude/settings.json`, and that includes `.env.example`.
- Read environment variables only in the module that uses them, with a local default: `process.env.CORS_ORIGIN || "http://localhost:5173"`.
- When adding a new environment variable, tell the user its name and default so they can add it to `backend/.env.example`.
- Never hardcode tokens, keys or passwords in source files.
