// Fails when a tracked or new file has CRLF line endings. CI runs it on Windows, where git may add them.
import { execFileSync } from "node:child_process";

import { filesWithCrlf } from "./line-endings.mjs";

const output = execFileSync(
  "git",
  ["ls-files", "--eol", "-z", "--cached", "--others", "--exclude-standard"],
  { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
);
const count = output.split("\0").filter(Boolean).length;
const wrong = filesWithCrlf(output);

if (count === 0) {
  console.error("Git listed no files, so nothing was checked. Run this inside the repository.");
  process.exitCode = 1;
} else if (wrong.length > 0) {
  console.error(`${wrong.length} file(s) have CRLF line endings:`);
  for (const file of wrong) {
    console.error(`  ${file}`);
  }
  console.error("Save them with LF line endings and run `pnpm lint` again.");
  process.exitCode = 1;
} else {
  console.log(`Line endings: ${count} files checked, 0 with CRLF.`);
}
