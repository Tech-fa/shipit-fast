# Ship It Fast

A desktop app for macOS 14 or later (Apple silicon and Intel) and Windows 11, for personal use by one owner. There is no Linux desktop build. Linux is only for servers: deploy targets, the cloud workspace and the relay host.

This is the skeleton. Every package builds and has one test, and nothing does real work yet.

## Set up

You need Node.js 22 (22.13 or later) and pnpm 9. Another major version of Node.js, or an older pnpm, stops the install with a message that names the version it expects. A newer pnpm switches to version 9 for this repository by itself.

```sh
pnpm install
pnpm typecheck
pnpm test
```

## Commands

Run these in the root folder. They cover every package.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts everything and restarts on changes: the desktop page on http://127.0.0.1:1420, the cloud server on http://127.0.0.1:3000, Expo on port 8081, and the daemon |
| `pnpm build` | Builds every package into its `dist/` folder |
| `pnpm typecheck` | Checks the types of all code, tests and config files |
| `pnpm lint` | Checks that every file has LF line endings. The lint rules come in WI-5110 |
| `pnpm test` | Runs the Vitest tests. They do not need a build first. Vitest only looks in the `test/` folder of a package |

For one package, add a filter: `pnpm --filter @shipitfast/daemon test`.

To open the desktop app in its own window you also need Rust and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/). Stop `pnpm dev` if it is running, because both use the same port. Then run `pnpm --filter @shipitfast/desktop tauri dev`.

## Folders

| Folder | What is in it |
| --- | --- |
| `apps/desktop` | The desktop app: React in a Tauri 2 window |
| `apps/mobile` | The phone app: Expo |
| `services/daemon` | `shipitfastd`, the process that owns projects, runtime, agent, policy and deploys |
| `services/cloud` | The cloud server: Fastify |
| `packages/protocol` | Types that the apps and services share |
| `packages/ui` | React components for the desktop app |
| `templates` | Starter projects for new apps |
| `evals` | Tests that measure the agent |
| `docs` | Documents, and checklists in `docs/verification` |

## Add a package

1. Copy `packages/protocol` without its `dist` and `node_modules` folders. Change the name, the description, the code and the test.
2. Add the package and its `test` folder to `references` in the root `tsconfig.json`. Without this, `pnpm typecheck` does not see the package.
3. To use it from another package, add `"@shipitfast/<name>": "workspace:*"` to that package's dependencies, and its folder to `references` in that package's `tsconfig.json` and `test/tsconfig.json`.
4. Run `pnpm install`, then `pnpm typecheck` and `pnpm test`. A test fails if a reference is missing.

Inside the repository, a package is read from its source through the `@shipitfast/source` export condition. Built programs and the phone app read its `dist/` folder.

## Line endings

Every text file has LF line endings on every system. `.gitattributes` makes git keep them on Windows, whatever your git settings are.
