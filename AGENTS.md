# Repository Guidelines

## Project Overview

Hob D&D is an executable D&D ruleset targeting SRD 5.2.1 and mechanically compatible homebrew. Official RAW prose and homebrew compile through one path into executable mechanics; the same runtime resolves both.

Status: pre-release, docs only. The repository holds `README.md`, `docs/architecture.md`, `.gitignore`, `mise.toml`, a CI workflow and this file. There is no `package.json`, source, test or license yet. Do not describe or invoke tooling that does not exist; create it as part of the first vertical slice.

## Architecture & Data Flow

Source of truth: `docs/architecture.md`. Planned pipeline:

```text
RAW / homebrew prose → readers → validators → semantic compiler → executable mechanics → runtime resolution → structured outcomes
```

- **This repo owns:** D&D vocabulary, rule resolution, content grammar, and semantic compilation into executable mechanics.
- **External Hob packages:** Hob Rules (game-neutral kernel) and Hob Wiki. Consume only their public interfaces. The ruleset must run headless, without the VTT.
- **One execution path:** official and homebrew content share the same readers, validators and runtime. Never add a second homebrew path.
- **No silent approximation:** unsupported or ambiguous mechanics produce diagnostics or an explicit request for GM adjudication.
- **Mechanics vs presentation:** compiled actions expose stable semantic identifiers and structured outcomes (source, targets/point, mechanical area, permitted result facts). The host owns presentation, audience projection, automation policy and secrecy. Cosmetic changes (size, colour, speed, asset, audio) never affect area, rolls, damage type, resources, targeting or timing. For example, Fireball and a "fireworks" reflavour are the same mechanical definition.
- **Environment rules:** traps, detection (including passive checks), disarming/bypass, locks, checks, saves, damage and conditions are reusable rule elements. They consume host-provided spatial and interaction events through the kernel. Do not special-case named traps or doors, and do not simulate patrols.
- **AI is optional:** it may help authoring. Validated mechanics execute without model calls.
- **First slice:** compile a simple attack plus an original homebrew damage rider, then prove interruptible resolution using Shield or Counterspell.
- **Before building:** evaluate dnd-srd-engine, the existing generic kernel and typed rule elements against representative RAW scenarios. Reuse upstream where it fits.

## Key Directories

| Path | Purpose |
| --- | --- |
| `docs/` | Architecture notes. Record material decisions as short ADRs here, for example `docs/adr/0001-<slug>.md`. |
| `README.md` | Public summary and status. |

When code lands, follow standard TypeScript package layout (`src/`, colocated or `test/` Vitest files) and expose modules through `package.json` `exports`, not custom path resolution. `dist/` and `coverage/` are gitignored build outputs.

## Development Commands

```sh
mise install     # the tools mise.toml pins
mise run ci      # every check; `mise run ci:<name>` runs one
```

Each check is a `ci:<name>` task in `mise.toml` that lists every file it reads as `sources`. CI runs only the checks a change touches, so a missing source is a check that silently doesn't run.

When you add `package.json`, use conventional pnpm scripts and record them here:

```sh
pnpm install
pnpm typecheck   # tsc --noEmit
pnpm lint        # biome check
pnpm test        # vitest run
pnpm build       # only if a publishable package needs it
```

Do not add custom build scripts or wrappers when native tool configuration covers the need.

## Code Conventions & Common Patterns

- Use strict TypeScript, native ESM and Biome for formatting and linting.
- Keep public interfaces small, typed and composable.
- Prefer pure domain logic, explicit dependencies (passed in, no globals) and composition over inheritance.
- Avoid speculative abstraction, duplicated state, circular dependencies and alpha compatibility shims.
- Report errors in rules and content as diagnostics or adjudication requests, never as silent fallbacks.
- Keep rules independent of tabletop transport and rendering.
- Add reusable rule elements only when an actual RAW or homebrew case needs them. Never special-case named content that existing primitives can express.
- Adopt a dependency only when the current slice needs it. Prefer maintained upstream libraries. Get approval before writing a bespoke replacement for an established solution.
- Deliver vertical slices. Stop once the requested behaviour works and is reasonably verified.
- Keep docs and code aligned.
- Commit messages use the Conventional Commits style seen in history, for example `docs: define composable gameplay and presentation boundaries`.

## Important Files

- `docs/architecture.md`: scope, boundaries, first slice and development baseline. Read it before any design work.
- `AGENTS.md`: these guidelines.
- `mise.toml`: the pinned tools and the checks CI runs.
- `.gitignore`: ignores `node_modules/`, `dist/`, `coverage/`, `*.tsbuildinfo` and `.env*` (except `.env.example`).

## Runtime/Tooling Preferences

- Node LTS and pnpm. Do not use npm, yarn or Bun lockfiles.
- TypeScript (stable) with strict mode and native ESM.
- Biome for linting and formatting, Vitest for tests, and Playwright only where browser behaviour matters.
- Use standard GitHub Actions for focused CI and standard dependency-update tooling.
- No automatic deployment or publishing without a release decision.
- No AI dependency for ordinary runtime behaviour.

## Content & Licensing

- Distribute only legally permitted SRD 5.2.1 content, with CC BY 4.0 attribution, plus original or properly licensed fixtures. No proprietary sourcebook text.
- Do not copy private campaign data, proprietary assets, credentials or personal infrastructure configuration from the prototype.
- Confirm license selection and compatibility before importing prototype code or publishing packages.

## Testing & QA

- Write focused Vitest tests and run type checks first. Skip redundant builds and exhaustive parity checks.
- Use scenario fixtures drawn from SRD 5.2.1 or original homebrew. Test that official and homebrew definitions with equivalent mechanics execute identically, and that results do not depend on presentation (reflavoured variants give the same mechanical outcome).
- Test diagnostics: unsupported or ambiguous input must yield a diagnostic or adjudication request.
- No coverage threshold is defined. Keep tests in proportion to the change.

## Agent skills

### Issue tracker

Issues live in GitHub Issues on `hobvtt/hob-dnd` (`gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`, plus
`in-progress` for a ticket an agent run has claimed. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
