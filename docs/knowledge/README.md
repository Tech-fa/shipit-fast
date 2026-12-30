# How Ship It Fast behaves now

These pages say what the project does today, in words that a person who does not code can read.

**There are no pages yet, because there is no code yet.** What is planned and decided is in [AGENTS.md](../../AGENTS.md) and on the project's board, not here.

## Rules for these pages

- One page per subject, listed on this page.
- Write only what the code does now. No plans, no specifications and no list of changes: git has the history.
- Check each statement against the code, and link to the file that does it.
- The pull request that changes how something behaves also changes its page.

## Pages to create

Create a page in the pull request that builds the first thing it would describe. Do not create it empty.

| Page | Create it with the first | What it says |
| --- | --- | --- |
| `notifications.md` | message sent to a person: on the desktop, on the phone or by email | What is sent, when and to whom |
| `background.md` | thing that runs by itself: a timer, a retry, a check or a clean-up | What runs, how often, and what happens when it fails |
| `statuses.md` | thing with a status, such as a task, an approval or a deploy | What each status means and what changes it |
| `permissions.md` | action that is allowed, asked about or refused | Who or what may do it, and who decides |
| `settings.md` | setting the owner can change | What it does, its default and where it is stored |

Another subject may have its own page. Add it to the list above when you create it.
