import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const root = join(import.meta.dirname, "..");
const packages = ["apps", "packages", "services"].flatMap((group) =>
  readdirSync(join(root, group))
    .filter((name) => existsSync(join(root, group, name, "package.json")))
    .map((name) => `${group}/${name}`),
);
const { references } = JSON.parse(readFileSync(join(root, "tsconfig.json"), "utf8")) as {
  references: { path: string }[];
};

test("finds the packages", () => {
  expect(packages).toContain("apps/desktop");
});

// `pnpm typecheck` skips a package that the root tsconfig.json does not name.
test.each(packages)("%s and its tests are type-checked", (path) => {
  const paths = references.map((reference) => reference.path);
  expect(paths).toContain(path);
  expect(paths).toContain(`${path}/test`);
});

test.each(packages)("%s has the scripts the root commands run", (path) => {
  const { scripts } = JSON.parse(readFileSync(join(root, path, "package.json"), "utf8")) as {
    scripts: Record<string, string>;
  };
  expect(Object.keys(scripts)).toEqual(expect.arrayContaining(["build", "dev", "test"]));
});
