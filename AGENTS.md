# Ship It Fast

Read this before you change anything. It holds what the project is, how to run it, what is already decided and the rules that must not be broken.

**There is no code yet.** Everything below is decided, not built. How the project behaves now is in [docs/knowledge/](docs/knowledge/README.md).

The codes in brackets are requirements and tickets on the project's board in T-run (https://tickets.tech-fa.ca). `WI-5102 D1` is decision D1 of ticket WI-5102.

## What it is

The owner downloads a desktop app and describes the app they want. An agent builds it on their computer with a live preview. One action deploys it to their own DigitalOcean or AWS account. A phone app can control the work from anywhere.

It is for personal use: one owner, no other user accounts (CON-01).

## Words

- **Daemon** (`shipitfastd`): the program without a window that owns projects, the runtime, the agent, the safety rules and deploys.
- **Workspace**: a machine that runs the daemon. This is the owner's computer, or a server in their own cloud account (a cloud workspace).
- **Relay**: the server that passes encrypted messages between the phone and a workspace. It runs in the owner's own cloud account (WI-5601).
- **Generated project**: the app that Ship It Fast builds for the owner. Its rules are not the rules of this repository.
- **Checkpoint**: a git commit and a copy of the development database that can be restored together.

## Commands

None yet. WI-5101 adds the first code. It must put the commands for setup, running, tests and build here.

## Rules for every change

1. A change in behaviour updates `docs/knowledge/` in the same pull request (SH-103).
2. Keep this file under 150 lines, and update it when a decision or a command changes (SH-103).
3. No tool's own folder (`.cursor/`, `.claude/`) holds project knowledge (SH-103).
4. Never write a secret, token or production credential to the repository, a log or the model's context (definition of done, FR-SEC-01).
5. New code has tests that pass in CI on every system it touches (definition of done). For the desktop app these are macOS 14 or later, on Apple silicon and Intel, and Windows 11 (CON-01).
6. A cloud test removes everything it created, and checks that by tag (definition of done).
7. Text for the user is plain language. An error says what happened and gives one next step (definition of done).
8. The decisions below are fixed. If one cannot work, stop and say why on the ticket. Do not pick something else.

The definition of done is on the board and in the brief of every backlog ticket.

## Promises to the owner

These must not be broken by any change.

- **Their cloud, their bill.** Ship It Fast never hosts their apps and never adds to cloud costs (BR-01). They use their own model key, and no credits are sold (FR-AGT-01).
- **No paid surprise.** They see a monthly estimate and confirm it before any paid cloud resource is created (FR-CLD-03).
- **No destructive surprise.** Dropping data, deleting files outside the project and every production change wait for a person's approval (FR-SAFE-01).
- **Everything is recorded** in a log that shows tampering and that the agent cannot change (FR-SAFE-03).
- **No lock-in.** A generated project is a normal git repository that runs with plain Docker, without Ship It Fast (NFR-PORT-01). Their apps keep working if Ship It Fast is gone (NFR-AVAIL-01).
- **Private.** Nothing is used for training. No telemetry unless they turn it on. Code goes only to the model provider they chose (FR-SEC-05).
- **The relay cannot read their work.** It sees only encrypted data (NFR-SEC-01).
- **No open door.** Neither their computer nor a cloud workspace opens a port to the internet (NFR-SEC-02).

## Decisions

### Code and tools

- pnpm and TypeScript everywhere, except the Rust part of the desktop app (WI-5101 D1).
- Node 22 and pnpm 9. CI fails on another major version (WI-5101 D2).
- LF line endings on every system (WI-5101 D3).
- No Linux build of the desktop app. Linux is only for servers (CON-01).
- ESLint 9, with one shared configuration (WI-5110 D1). Turborepo runs the tasks, without a remote cache (WI-5112 D1).
- End-to-end tests use Playwright on both systems (WI-5109 D1).

### How the parts talk

- The daemon does the work. The desktop app never touches its database or the project files directly (WI-5104 D2), and the chat panel holds no agent logic (WI-5305 D1).
- Messages are JSON-RPC 2.0 over WebSocket (WI-5102 D1). The same methods work on the computer and through the relay (WI-5626 D2).
- zod schemas define the messages. TypeScript types come from them and are never written by hand (WI-5102 D2).
- The daemon only listens on the machine itself. Remote access goes out through the relay (WI-5103 D3).
- The daemon stores its data in SQLite, and only one module writes to it (WI-5103 D1).

### Desktop and phone

- The desktop app is Tauri, not Electron (WI-5104 D1).
- Styling is plain CSS variables and CSS modules (WI-5105 D1). Dialogs, menus, tooltips and tabs use Radix (WI-5105 D2).
- The phone app is Expo with Expo Router (WI-5605 D1).

### Agent and safety

- Every tool call passes the policy engine inside the agent loop, so no tool can skip it (WI-5302 D2).
- Deny wins over ask, and ask wins over allow (WI-5401 D1). An action nobody classified is ask (WI-5401 D2). Rules locked in code cannot be relaxed by editing a file (WI-5401 D3).
- An approval nobody answers becomes a no (WI-5402 D1).
- If an action cannot be written to the log, it does not run (WI-5403 D3).
- The agent's commands run in the project's container, never on the owner's computer itself (WI-5304 D1).

### Generated projects

- Containers only open ports on the machine itself, not on the local network (WI-5201 D1). The phone preview of a mobile app is an exception while it runs (WI-5954 D1).
- `shipitfast.json` describes a project (WI-5106 D1). It never holds a secret value (WI-5106 D2).

### Secrets

- On the owner's computer, secrets are kept in the system keychain (WI-5405 D1). Production secrets on DigitalOcean are in a sealed file on the server, and the computer keeps no copy (WI-5509 D1).
- No call returns a secret's value, only names (WI-5405 D2).
- Logs and events show `[secret:NAME]` in place of a value (WI-5406 D1).

### Cloud

- A deploy to production always asks first (WI-5506 D2).
- Development and production databases are always separate, and the agent never gets the production address (WI-5508 D1).
- Every cloud resource has the tags `shipitfast-managed`, `shipitfast-project` and `shipitfast-env` (WI-5505 D2).
- The relay runs on one server with Postgres, without Redis (WI-5601 D1). It has one owner and no sign-up (WI-5602 D1).
- libsodium is the only encryption library for pairing and the relay (WI-5603 D2).

These are the decisions that touch more than one part. A ticket's brief lists its own decisions too: read them before you start.
