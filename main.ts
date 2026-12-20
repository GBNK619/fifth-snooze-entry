import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Five snoozes in and your blanket has custody of you now. I'm telling your 9 a.m. meeting you chose this.";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const trimmed = entry.trim();
if (trimmed.length < 1 || trimmed.length > 139 || trimmed.length !== 104) {
  throw new Error(
    `Entry must be 1..139 characters and exactly 104 trimmed; got ${trimmed.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = (process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt";

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry, "utf8");
