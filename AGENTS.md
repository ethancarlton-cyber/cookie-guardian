# Cookie Guardian pages

Website pages (home and privacy policy) for Cookie Guardian, a Chrome extension that deletes cookies when you close tabs.

Owner: Ethan Carlton. Account: personal. This repo is private. Never add collaborators, never make it public, never copy personal material into a work repo.

## Where all the context is

Read these files in this repo before doing anything. Create any that are missing:

1. `context/CONTEXT.md`: the current picture, open items, what to do next. Read this first.
2. `context/TIMELINE.md`: dated log of everything done on this project, oldest first.
3. `context/DECISIONS.md`: every decision with its reason. Never re-open one without a new fact.
4. `context/ACTION-LOG.md`: the step-by-step record of what was actually done.
5. `context/conversations/`: full readable transcripts of every past AI session on this project, newest last. `context/TIMELINE-from-conversations.md` lists them one line each.
6. `context/raw/`: the original session files, gzipped, for when a transcript summary is not enough.
7. `context/memory/`: long-term facts and rules about this project.
8. `context/FILES-NOT-IN-GIT.md`: large or binary files that live only on Ethan's PC (path and size), if any.

Also in this repo: `README.md`.

Related repos: ethancarlton-cyber/cookie-guardian-2 (extension source), ethancarlton-cyber/cookie-guardian-backup

## How to work on this project

1. Read `context/CONTEXT.md` and the last 20 lines of `context/TIMELINE.md` (in this repo).
2. Follow the project rules below.
3. Change things in small steps. No live host is connected (GitHub Pages is off). Work on a `claude/<task>` branch and open a draft PR; Ethan merges.
4. Ask Ethan only when a decision is genuinely his. Otherwise decide, write down why, and carry on.

## Record everything, long term (mandatory, every tool, every session)

This applies to every agent: Claude, Cursor, Grok, OpenAI Codex, or any other. Nothing you do may live only in your chat.

- After each meaningful step, append one line to `context/ACTION-LOG.md` (date, tool, what you did).
- Append each decision, with its reason, to `context/DECISIONS.md`.
- Append a dated line to `context/TIMELINE.md` for each piece of work finished.
- Update `context/CONTEXT.md` so it states the current position and next steps.
- If your tool can export the conversation, save it to `context/conversations/YYYY-MM-DD-HHMM-<topic>.md`.
- Before ending, commit and push these files. They are text only, so commit them to the same branch as your work: `git add context && git commit -m "context: <what changed>" && git push`. Unpushed work does not count, because Ethan works from his phone and cloud agents.

## Project rules

None written yet. See README.md for how the project works.
