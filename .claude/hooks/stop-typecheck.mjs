// Stop hook: type-checks the frontend when it has uncommitted TypeScript
// changes, and sends Claude back to fix any errors before finishing.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { frontendBin, getProjectDir, readStdin, respond, run } from "./shared.mjs";

const input = await readStdin();
const projectDir = getProjectDir(input);
const tsc = frontendBin(projectDir, "tsc");

const changed = execFileSync("git", ["status", "--porcelain", "--", "frontend"], { cwd: projectDir, encoding: "utf8" })
    .split("\n")
    .some((line) => /\.(tsx?|json)$/.test(line.trim()));

if (!changed || !tsc) process.exit(0);

const output = run(tsc, ["--noEmit"], { cwd: path.join(projectDir, "frontend"), timeout: 60_000 });

if (output) {
    // Block only once per stop, so a failure Claude can't fix doesn't loop forever.
    respond(
        input.stop_hook_active
            ? { systemMessage: `Frontend typecheck still fails:\n${output}` }
            : { decision: "block", reason: `Frontend typecheck (tsc) fails; fix these before finishing:\n${output}` },
    );
}
