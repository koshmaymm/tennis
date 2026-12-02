// Helpers shared by the hook scripts in this folder.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

// Reads the hook payload JSON that Claude Code sends on stdin.
export const readStdin = async () => {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    return JSON.parse(data || "{}");
};

export const getProjectDir = (input) =>
    process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();

// The tool's file_path relative to the project root: "frontend/src/api.ts".
export const toProjectPath = (projectDir, filePath) =>
    path.relative(projectDir, path.resolve(filePath ?? ""));

// A binary from frontend/node_modules/.bin, or null when it isn't installed.
export const frontendBin = (projectDir, name) => {
    const bin = path.join(projectDir, "frontend/node_modules/.bin", name);
    return existsSync(bin) ? bin : null;
};

// Runs a command; returns its output on failure, null on success.
export const run = (command, args, { cwd, timeout = 20_000 } = {}) => {
    try {
        execFileSync(command, args, { cwd, stdio: "pipe", timeout });
        return null;
    } catch (error) {
        return `${error.stdout ?? ""}${error.stderr ?? ""}`.trim() || error.message;
    }
};

// Prints the hook's JSON result and ends the process.
export const respond = (result) => {
    process.stdout.write(JSON.stringify(result));
    process.exit(0);
};
