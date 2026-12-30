import { expect, test } from "vitest";

import { filesWithCrlf } from "./line-endings.mjs";

/** One entry the way `git ls-files --eol -z` prints it. */
function entry(index: string, worktree: string, path: string): string {
  return `i/${index.padEnd(5)} w/${worktree.padEnd(5)} attr/text=auto eol=lf     \t${path}`;
}

function output(...entries: string[]): string {
  return entries.map((line) => `${line}\0`).join("");
}

test("accepts files with LF, files without line endings, binary files and empty output", () => {
  expect(
    filesWithCrlf(
      output(entry("lf", "lf", "a.ts"), entry("none", "none", "b"), entry("-text", "-text", "c.png")),
    ),
  ).toEqual([]);
  expect(filesWithCrlf("")).toEqual([]);
});

test.each(["crlf", "mixed"])("names a file whose working copy is %s", (kind) => {
  expect(filesWithCrlf(output(entry("lf", "lf", "ok.ts"), entry("lf", kind, "src/bad.ts")))).toEqual([
    "src/bad.ts",
  ]);
});

test.each(["crlf", "mixed"])("names a file that git stores as %s", (kind) => {
  expect(filesWithCrlf(output(entry(kind, "lf", "src/bad.ts")))).toEqual(["src/bad.ts"]);
});

test("names a new file that git does not track yet", () => {
  expect(filesWithCrlf(output(entry("", "crlf", "new.ts")))).toEqual(["new.ts"]);
});

test("keeps spaces and accents in a path, and ignores w/crlf inside one", () => {
  expect(
    filesWithCrlf(output(entry("lf", "crlf", "docs/é tude.md"), entry("lf", "lf", "x/w/crlf y.md"))),
  ).toEqual(["docs/é tude.md"]);
});
