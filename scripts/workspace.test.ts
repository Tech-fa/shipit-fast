import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { expect, test } from "vitest";

interface PackageJson {
  name: string;
  scripts: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
}

const root = join(import.meta.dirname, "..");

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(join(root, path), "utf8")) as T;
}

/** The folders a tsconfig.json refers to, from the root folder and with forward slashes. */
function referencesOf(folder: string): string[] {
  const { references = [] } = readJson<{ references?: { path: string }[] }>(
    posix.join(folder, "tsconfig.json"),
  );
  return references.map(({ path }) => posix.join(folder, path));
}

const packages = ["apps", "packages", "services"].flatMap((group) =>
  readdirSync(join(root, group))
    .filter((name) => existsSync(join(root, group, name, "package.json")))
    .map((name) => `${group}/${name}`),
);
const folderOf = new Map(
  packages.map((folder) => [readJson<PackageJson>(`${folder}/package.json`).name, folder]),
);

test("finds the packages", () => {
  expect(packages).toContain("apps/desktop");
});

// `pnpm typecheck` skips a package that the root tsconfig.json does not name.
test.each(packages)("%s and its tests are type-checked", (folder) => {
  expect(referencesOf(".")).toEqual(expect.arrayContaining([folder, `${folder}/test`]));
});

// Without the reference, a change in the other package does not re-check this one.
test.each(packages)("%s refers to the packages it uses", (folder) => {
  const { dependencies, devDependencies, peerDependencies } = readJson<PackageJson>(
    `${folder}/package.json`,
  );
  const used = Object.entries({ ...dependencies, ...devDependencies, ...peerDependencies })
    .filter(([, version]) => version.startsWith("workspace:"))
    .map(([name]) => folderOf.get(name));

  expect(referencesOf(folder)).toEqual(expect.arrayContaining(used));
  expect(referencesOf(`${folder}/test`)).toEqual(expect.arrayContaining([folder, ...used]));
});

test.each(packages)("%s has the scripts the root commands run", (folder) => {
  const { scripts } = readJson<PackageJson>(`${folder}/package.json`);
  expect(Object.keys(scripts)).toEqual(expect.arrayContaining(["build", "dev", "test"]));
});

// Vitest only looks in test/, so a test file in src/ would never run.
test.each(packages)("%s keeps its tests in test/", (folder) => {
  const source = join(root, folder, "src");
  const files = readdirSync(source, { recursive: true, encoding: "utf8" });
  expect(files.filter((file) => /\.(test|spec)\.\w+$/.test(file))).toEqual([]);
});
