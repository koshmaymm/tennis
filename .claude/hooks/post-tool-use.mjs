// PostToolUse hook: checks a file after Claude writes it and feeds any
// problems back so they get fixed right away. Prints nothing when all is well.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
    frontendBin,
    getProjectDir,
    readStdin,
    respond,
    run,
    toProjectPath,
} from "./shared.mjs";

const lintFrontendFile = (projectDir, file) => {
    const eslint = frontendBin(projectDir, "eslint");
    if (!eslint) return null;

    const frontendDir = path.join(projectDir, "frontend");
    const output = run(eslint, [path.relative(frontendDir, path.join(projectDir, file))], { cwd: frontendDir });
    return output && `ESLint errors in ${file}:\n${output}`;
};

const checkBackendSyntax = (projectDir, file) => {
    const output = run(process.execPath, ["--check", path.join(projectDir, file)], { cwd: projectDir });
    return output && `Syntax error in ${file}:\n${output}`;
};

// A file in one of these folders must be re-exported from the folder's index.
const BARRELS = [
    { folder: "backend/src/controllers/", index: "index.js", spec: (name) => `"./${name}.js"` },
    { folder: "backend/src/middlewares/", index: "index.js", spec: (name) => `"./${name}.js"` },
    { folder: "frontend/src/store/", index: "index.ts", spec: (name) => `'./${name}'` },
];

const checkReExport = (projectDir, file) => {
    const barrel = BARRELS.find(({ folder }) => file.startsWith(folder));
    if (!barrel) return null;

    const name = path.basename(file, path.extname(file));
    const rest = file.slice(barrel.folder.length);
    if (name === "index" || rest.includes("/")) return null;

    const indexPath = path.join(projectDir, barrel.folder, barrel.index);
    const index = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : "";
    if (index.includes(`from ${barrel.spec(name)}`)) return null;

    return `${file} is not re-exported from ${barrel.folder}${barrel.index}. Add \`export { ... } from ${barrel.spec(name)};\` there; other code imports only from the index.`;
};

// Resolves every tsconfig "paths" alias through vite's resolve.alias and
// reports the ones that land somewhere else (or nowhere).
const checkAliasSync = async (projectDir) => {
    const frontendDir = path.join(projectDir, "frontend");
    let paths;
    let aliases;
    try {
        paths = JSON.parse(readFileSync(path.join(frontendDir, "tsconfig.json"), "utf8")).compilerOptions.paths ?? {};
        const config = (await import(pathToFileURL(path.join(frontendDir, "vite.config.ts")).href)).default;
        aliases = config.resolve?.alias ?? [];
    } catch (error) {
        return `Couldn't compare aliases in frontend/tsconfig.json and vite.config.ts: ${error.message}`;
    }

    if (!Array.isArray(aliases)) {
        aliases = Object.entries(aliases).map(([find, replacement]) => ({ find, replacement }));
    }

    const resolveWithVite = (spec) => {
        for (const { find, replacement } of aliases) {
            if (find instanceof RegExp ? find.test(spec) : spec === find || spec.startsWith(`${find}/`)) {
                return spec.replace(find, replacement);
            }
        }
        return null;
    };

    const mismatches = Object.entries(paths).flatMap(([key, [target]]) => {
        const spec = key.replace("*", "Sample");
        const expected = target.replace("*", "Sample").replace(/^\.\//, "/");
        const actual = resolveWithVite(spec);
        return actual === expected ? [] : [`  ${key}: tsconfig → ${expected}, vite → ${actual ?? "no alias"}`];
    });

    return mismatches.length
        ? `Import aliases are out of sync between frontend/tsconfig.json "paths" and vite.config.ts resolve.alias:\n${mismatches.join("\n")}`
        : null;
};

const input = await readStdin();
const projectDir = getProjectDir(input);
const file = toProjectPath(projectDir, input.tool_input?.file_path);

if (!existsSync(path.join(projectDir, file))) process.exit(0);

const problems = [];

if (/^frontend\/.*\.tsx?$/.test(file) && !file.includes("node_modules/")) {
    problems.push(lintFrontendFile(projectDir, file));
}

if (/^backend\/.*\.js$/.test(file) && !file.includes("node_modules/")) {
    problems.push(checkBackendSyntax(projectDir, file));
}

problems.push(checkReExport(projectDir, file));

if (file === "frontend/tsconfig.json" || file === "frontend/vite.config.ts") {
    problems.push(await checkAliasSync(projectDir));
}

const reason = problems.filter(Boolean).join("\n\n");
if (reason) respond({ decision: "block", reason });
