# Repository Guidelines

## Project overview

Hob D&D is an executable D&D ruleset targeting SRD 5.2.1 and mechanically compatible homebrew. Official RAW prose and
homebrew compile through one path into executable mechanics, and the same runtime resolves both.

Status: pre-release, docs only. Create tooling as part of the first vertical slice; use and describe only what exists.

Before any design work or code, read [docs/architecture.md](docs/architecture.md): scope, boundaries, the first slice,
what to evaluate before building, and the TypeScript toolchain and layout to set up.

## Invariants

- This repository owns D&D vocabulary, rule resolution, content grammar and semantic compilation. Consume Hob Rules (the
  game-neutral kernel) and Hob Wiki only through their public interfaces. The ruleset runs headless, without the VTT.
- Official and homebrew content share the same readers, validators and runtime. There is never a second homebrew path.
- Unsupported or ambiguous mechanics produce a diagnostic or an explicit request for GM adjudication, never a silent
  approximation or fallback.
- Compiled actions expose stable semantic identifiers and structured outcomes. The host owns presentation, audience
  projection, automation policy and secrecy, and a cosmetic change never affects mechanics.
- Validated mechanics execute without model calls. AI may help authoring.
- Add a reusable rule element only when an actual RAW or homebrew case needs it. Never special-case named content that
  existing primitives can express.

## Conventions

- Keep public interfaces small, typed and composable. Prefer pure domain logic, dependencies passed in and composition
  over inheritance. Avoid speculative abstraction, duplicated state, circular dependencies and alpha compatibility shims.
- Adopt a dependency only when the current slice needs it, and prefer maintained upstream libraries. Get approval before
  writing a bespoke replacement for an established solution. Use native tool configuration, not custom build scripts or
  wrappers.
- Deliver vertical slices. Keep docs and code aligned, and record material decisions as short ADRs in
  `docs/adr/0001-<slug>.md` form.
- Commit messages use Conventional Commits.
- Never deploy or publish without a release decision.

## Content and licensing

- Distribute only legally permitted SRD 5.2.1 content, with CC BY 4.0 attribution, plus original or properly licensed
  fixtures. No proprietary sourcebook text.
- Do not copy private campaign data, proprietary assets, credentials or personal infrastructure configuration from the
  prototype.
- Confirm license selection and compatibility before importing prototype code or publishing packages.

## Development commands

```sh
mise run setup   # tools, dependencies and agent skills; `scripts/setup.sh` where mise is missing
mise run ci      # every check; `mise run ci:<name>` runs one
```

## The standard tasks

Every project has `mise run setup`, `build`, `lint`, `test`, `fmt` and `ci`, and `dev` where there is something to run.
CI, image builds, hooks and the software factory call the same names, so put a new command in its task, then call the
task. The [README of `Thedougler/repo-template`](https://github.com/Thedougler/repo-template#the-standard-tasks) says how
to extend one.

In a Coder workspace, the dev container, a factory run or a Claude Code cloud session, setup has already run. When
something is missing, [declare it](https://github.com/Thedougler/repo-template#setup), so that `mise run setup` installs
it everywhere.

Each check is a `ci:<name>` task that lists every file it reads as `sources`: the project's own in `mise.toml`, the
shared ones in `.config/mise/conf.d/`. CI runs only the checks a change touches, so a missing source is a check that
silently does not run. CI itself is shared by every project and changed in `Thedougler/repo-template`, as are the other
files `README.md` there lists as the template's.

## Verification

- The evidence for a change is a pass from each `ci:<name>` check whose `sources` cover the files you changed. Run each
  one once, and again only when its inputs changed or it failed. CI runs the rest. `mise tasks info ci:<name>` shows a
  check's `sources`.
- When a change alters behavior that no check covers, or is risky, do what the user would do (run the command, send the
  request) and report what you observed. For a bug, show the steps that failed before and work now.
- In a project with a UI, the evidence also includes a screenshot of the rendered result.
- Do what was asked. List other work worth doing at the end, and leave it.

This project's own checks go below this line.

## Delivery

Every change lands through a pull request whose CI is green. What the software factory does for
it: `docs/services/factory.md` in `Thedougler/homelab-ops`.

After a push, follow the change with `ci-events` in a background job. It prints one JSON line per thing to act on, such
as why a check failed or what blocks the merge:

```sh
ci-events --pr 123                # until CI passes or fails
ci-events --pr 123 --until live   # through the merge, and the deployment where the project has one
ci-events --pr 123 --status       # where it stands now, without waiting
```

The skill `ci-events` says what to do about each line, and how to wait where background jobs don't report back.

## Agent skills

### Issue tracker

Issues live in GitHub Issues on this repository (`gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Five state roles, one per issue at a time: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`,
`wontfix`. `in-progress` is separate: it is a claim, and says that an agent run is working on the issue. See
`docs/agents/triage-labels.md`.

### Domain docs

Take a term from the glossary (through root `GLOSSARY-MAP.md` if there is one, else root `GLOSSARY.md`), then from the
code, tests and docs. Decisions are in `docs/adr/`. Any of these files can be absent. See `docs/agents/domain.md`.
