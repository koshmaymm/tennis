// PreToolUse hook: enforces the mechanical parts of .claude/rules/ before a
// tool runs. Reads the hook payload from stdin; prints a JSON decision only
// when a check fails, otherwise exits silently and the tool proceeds.
import path from "node:path";
import { getProjectDir, readStdin, respond, toProjectPath } from "./shared.mjs";

const decide = (decision, reason) =>
    respond({
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: decision,
            permissionDecisionReason: reason,
        },
    });

const ENV_FILE = /(^|[\s/'"=<>])\.env(\.[\w-]+)?(?=$|[\s'";|&)>])/;

// Code and config files where an absolute path would tie the project to one machine.
const CODE_FILE = /\.(m?js|cjs|tsx?|json|css|html|sh)$/;
const MACHINE_PATH = /(^|[\s'"`(=:,/[])(\/(Users|home|root|private|tmp|var|opt|Volumes)\/|[A-Za-z]:\\)/m;
const ROOT_IMPORT = /(\bfrom\s+|\bimport\s*\(\s*|^\s*import\s+|\brequire\s*\(\s*)['"]\//m;

// Text the tool is about to write: Write content, Edit new_string, or every
// MultiEdit new_string.
const newText = (input) =>
    [
        input.content,
        input.new_string,
        ...(input.edits ?? []).map((edit) => edit.new_string),
    ]
        .filter((text) => typeof text === "string")
        .join("\n");

const checkFile = (input, projectDir) => {
    const file = toProjectPath(projectDir, input.file_path);
    const text = newText(input);
    const base = path.basename(file);

    if (/^\.env(\..+)?$/.test(base)) {
        return ["deny", `${file}: never write .env files (rules/secrets.md). Tell the user the variable name and default instead.`];
    }

    if (CODE_FILE.test(file)) {
        const machinePath = text.match(MACHINE_PATH);
        if (machinePath) {
            return ["deny", `${file}: no machine-specific absolute paths like "${machinePath[2]}..."; build the path from the project or file folder (rules/paths.md).`];
        }

        if (ROOT_IMPORT.test(text)) {
            return ["deny", `${file}: imports never start with "/"; use an alias in the frontend or a relative path in the backend (rules/paths.md).`];
        }
    }

    if (file.startsWith("frontend/src/")) {
        if (/\.jsx?$/.test(file)) {
            return ["deny", `${file}: the frontend is TypeScript only; use .ts or .tsx (frontend-components skill).`];
        }

        if (/\.module\.css$/.test(file)) {
            return ["deny", `${file}: no CSS Modules; use a plain index.css with one BEM block (frontend-styles skill).`];
        }

        if (/\.tsx?$/.test(file)) {
            if (/(from\s+|import\s*\(\s*)['"]\.\.\//.test(text)) {
                return ["deny", `${file}: import across folders through an alias (atoms/, molecules/, organisms/, pages/, routes/, store, api), never '../' (rules/frontend/api.md).`];
            }

            if (file !== "frontend/src/api.ts" && /(^|[^.\w])fetch\s*\(/.test(text)) {
                return ["deny", `${file}: don't call fetch directly; use apiGet/apiPost/apiDelete from 'api' (rules/frontend/api.md).`];
            }

            if (/^\s*(export\s+(default\s+)?)?function\s+[A-Z]/m.test(text)) {
                return ["deny", `${file}: define components as arrow functions, \`const Name = () => {}\`, never with \`function\` (frontend-components skill).`];
            }
        }

        const globalCss = ["frontend/src/index.css", "frontend/src/reset.css"];
        if (file.endsWith(".css") && !globalCss.includes(file)) {
            if (/#[0-9a-fA-F]{3,8}\b|\b(rgb|hsl)a?\(/.test(text)) {
                return ["deny", `${file}: no raw colors in component CSS; use var(--color-*) and add new variables in frontend/src/index.css (frontend-styles skill).`];
            }
        }
    }

    if (file.startsWith("backend/") && file.endsWith(".js")) {
        if (/^\s*(import|export)\b[^\n]*\bfrom\s+'/m.test(text)) {
            return ["deny", `${file}: backend uses double quotes (rules/backend/style.md).`];
        }

        if (/^\s*(export\s+)?(async\s+)?function\s/m.test(text)) {
            return ["deny", `${file}: backend functions are arrow functions assigned to a const (rules/backend/style.md).`];
        }

        if (/^backend\/src\/(controllers|middlewares)\//.test(file) && /\bconsole\.log\s*\(/.test(text)) {
            return ["deny", `${file}: no console.log in controllers or middlewares; logging goes through requestLogger (backend-express skill).`];
        }
    }

    return null;
};

const checkBash = (input) => {
    const command = input.command ?? "";

    if (ENV_FILE.test(command)) {
        return ["deny", "Shell commands must not touch .env files (rules/secrets.md)."];
    }

    if (/\bgit\s+push\b[^\n]*(\s--force\b|\s--force-with-lease\b|\s-f\b)/.test(command)) {
        return ["deny", "Force-pushing is not allowed (rules/git.md)."];
    }

    if (/\bgit\s+push\b/.test(command)) {
        return ["ask", "Pushing publishes commits; confirm the user asked for it (rules/git.md)."];
    }

    // `npm install` alone (or with flags like --prefix) only restores
    // package-lock.json; naming a package adds a dependency.
    const install = command.match(/\bnpm\s+(?:install|i|add)\b([^;&|\n]*)/);
    if (install) {
        const packages = install[1]
            .replace(/--prefix\s+\S+/g, "")
            .split(/\s+/)
            .filter((token) => token && !token.startsWith("-"));
        if (packages.length > 0) {
            return ["ask", `This adds npm dependencies (${packages.join(", ")}); confirm the user wants them.`];
        }
    }

    return null;
};

const input = await readStdin();
const projectDir = getProjectDir(input);
const toolInput = input.tool_input ?? {};

const result = ["Write", "Edit", "MultiEdit"].includes(input.tool_name)
    ? checkFile(toolInput, projectDir)
    : input.tool_name === "Bash"
      ? checkBash(toolInput)
      : null;

if (result) decide(...result);
