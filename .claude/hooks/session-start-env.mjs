// SessionStart hook: for every folder with a .env.example, checks that its .env
// exists and sets every variable the example lists. Reports variable names
// only; values never leave this script, since its output reaches Claude.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { getProjectDir, readStdin, respond } from "./shared.mjs";

const ENV_LINE = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/;

// Variable name → whether it has a non-empty value.
const readKeys = (file) =>
    new Map(
        readFileSync(file, "utf8")
            .split("\n")
            .map((line) => line.match(ENV_LINE))
            .filter(Boolean)
            .map(([, key, value]) => [key, !/^\s*(""|'')?\s*(#.*)?$/.test(value)]),
    );

const checkFolder = (projectDir, folder) => {
    const example = path.join(projectDir, folder, ".env.example");
    const env = path.join(projectDir, folder, ".env");
    const label = folder || ".";

    if (!existsSync(example)) return null;
    if (!existsSync(env)) return `${label}/.env is missing; copy it from ${label}/.env.example and fill it in.`;

    const expected = readKeys(example);
    const actual = readKeys(env);
    const missing = [...expected.keys()].filter((key) => !actual.has(key));
    const empty = [...expected.keys()].filter((key) => actual.has(key) && !actual.get(key));

    return [
        missing.length && `${label}/.env is missing: ${missing.join(", ")}`,
        empty.length && `${label}/.env has empty values for: ${empty.join(", ")}`,
    ]
        .filter(Boolean)
        .join("\n") || null;
};

const input = await readStdin();
const projectDir = getProjectDir(input);

const folders = [
    "",
    ...readdirSync(projectDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "node_modules")
        .map((entry) => entry.name),
];

const problems = folders.map((folder) => checkFolder(projectDir, folder)).filter(Boolean).join("\n");

if (problems) {
    respond({
        systemMessage: `Environment check:\n${problems}`,
        hookSpecificOutput: {
            hookEventName: "SessionStart",
            additionalContext: `Environment check found problems (names only; never read .env files to investigate, ask the user):\n${problems}`,
        },
    });
}
