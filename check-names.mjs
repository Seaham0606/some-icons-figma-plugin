// The styles are line, fill and color (see AGENTS.md). Fails when a retired name comes back.
import { readFileSync } from "node:fs";

const RETIRED = /["'`](outline|filled)["'`]|style-(outline|filled)|Style(Outline|Filled)|>\s*(Outline|Filled)\s*</;
const found = ["ui.html", "code.ts", "code.js", "README.md"].flatMap((f) =>
  readFileSync(f, "utf8").split("\n").flatMap((line, i) => (RETIRED.test(line) ? [`${f}:${i + 1}: ${line.trim()}`] : [])));
if (found.length) {
  console.error(`Retired style names:\n${found.join("\n")}`);
  process.exit(1);
}
console.log("Style names are fine.");
