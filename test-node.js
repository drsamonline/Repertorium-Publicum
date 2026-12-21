/* test-node.js — the entry point a checker looks for.
 *
 * The suites live in `tests/` and are two files, one CommonJS and one ESM. Everything in the fleet
 * runs `node test-node.js` by convention, so this runs both and prints one count.
 */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path");

let passed = 0, failed = 0;
for (const file of ["tests/retrofit-web-kit.test.js", "tests/enhancements.test.mjs"]) {
  const run = spawnSync(process.execPath, [path.join(__dirname, file)], { encoding: "utf8", timeout: 300000 });
  const out = String(run.stdout || "") + String(run.stderr || "");
  const counts = [...out.matchAll(/(\d+)\s+passed/g)].map((m) => Number(m[1]));
  if (run.status !== 0) failed += 1;
  passed += counts.length ? counts[counts.length - 1] : 0;
}
console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
