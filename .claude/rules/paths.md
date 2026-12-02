# No absolute paths

- Never write machine-specific absolute paths in project files: no `/Users/...`, `/home/...`, `/tmp/...` or `C:\...`. They break on every other machine.
- In code, build paths from a known base: `path.join(import.meta.dirname, "data.json")` in the backend, aliases or same-folder `./` imports in the frontend.
- Imports never start with `/`. Use an alias (`atoms/Title`, `api`) in the frontend and a relative `./`/`../` path with `.js` in the backend.
- Hook commands in `.claude/settings.json` start from `$CLAUDE_PROJECT_DIR`, and hook scripts use `getProjectDir` from `.claude/hooks/shared.mjs`. Claude Code sets this variable only for hooks; it is not set in Bash commands or when the app runs, so don't use it there. Shell commands use paths relative to the project root, or `$(git rev-parse --show-toplevel)`.
- Enforced by the PreToolUse hook for code and config files (`.js`, `.mjs`, `.ts`, `.tsx`, `.json`, `.css`, `.html`, `.sh`).
