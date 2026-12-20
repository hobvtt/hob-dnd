# Repository Guidelines

Read [docs/architecture.md](docs/architecture.md) and hob's
[AGENTS.md](https://github.com/hobvtt/hob/blob/main/AGENTS.md) before any design work; hob's rules
apply here too.

## Project Overview

Hob D&D is the D&D 2024 rules pack for hob: an ordinary hob extension in TypeScript that targets SRD
5.2.1 and homebrew written in the same style. Published rules prose and homebrew compile through one
grammar into rule elements, and the same runtime resolves both.

Status: pre-release, docs only. The repository holds `README.md`, `LICENSE` (MIT),
`docs/architecture.md`, `.gitignore` and this file. There is no `package.json`, source, test or CI
yet. Do not describe or invoke tooling that does not exist; create it as part of the first slice.

## Architecture & Data Flow

Source of truth: `docs/architecture.md`. The pipeline:

```text
rules prose (SRD or homebrew) → grammar → rule elements → turn driver and runtime → semantic outcomes
```

- **This repo owns:** the grammar for D&D rules prose, the D&D vocabulary and note types, rule
  elements and policies, the turn driver, optional rules and semantic outcomes.
- **Hob owns:** the game-neutral kernel (`@hobvtt/rules`), the llm-wiki (`@hobvtt/wiki`), the
  operation bus, audiences, presentation and secrecy. Use only hob's public extension API; if the
  pack needs more, propose a general primitive in hob. The pack runs headless from the CLI.
- **One execution path:** published and homebrew content share the same readers and runtime. Never
  add a second homebrew path, and never special-case a named spell, feature, trap or item: grow
  coverage by widening the grammar and reusing rule elements.
- **No silent approximation:** a sentence the grammar can't read is unresolved, and at the table
  play pauses for the GM.
- **Mechanics vs presentation:** compiled actions expose stable action ids and structured outcomes
  (source, targets or point, mechanical area, result facts). Cosmetic changes (size, colour, speed,
  asset, audio) never affect area, rolls, damage type, resources, targeting or timing; Fireball and
  a "fireworks" reflavour are the same mechanical definition.
- **Environment rules:** traps, detection (including passive checks), locks, disarming, checks,
  saves, damage and conditions are reusable rule elements that consume hob's spatial and
  interaction events.
- **No bundled agent:** validated mechanics execute without model calls.
- **First slice:** an attack with seeded dice; Shield as a reaction that pauses the turn and turns a
  hit into a miss; an original reactive homebrew item in RAW style that plays like printed content.
- **Before building:** look for maintained upstream libraries for each piece and reuse them where
  they fit.

## Key Directories

| Path | Purpose |
| --- | --- |
| `docs/` | Architecture. Record material decisions as short ADRs, for example `docs/adr/0001-<slug>.md`. |
| `README.md` | Public summary, status and the SRD 5.2.1 attribution. |

When code lands, follow standard TypeScript package layout (`src/`, colocated Vitest files) and
expose modules through `package.json` `exports`. `dist/` and `coverage/` are gitignored.

## Development Commands

None exist yet. When you add `package.json`, use conventional pnpm scripts and record them here:

```sh
pnpm install
pnpm typecheck   # tsc --noEmit
pnpm lint        # biome check
pnpm test        # vitest run
```

Do not add custom build scripts or wrappers when native tool configuration covers the need.

## Code Conventions & Common Patterns

- Strict TypeScript, native ESM, Biome for formatting and linting.
- Small, typed, composable public interfaces; pure domain logic with explicit dependencies.
- Mechanics code never names a feature; it reads a form's data.
- Report unreadable or unsupported rules as unresolved, never as silent fallbacks.
- Adopt a dependency only when the current slice needs it; get approval before writing a bespoke
  replacement for an established solution.
- Deliver vertical slices, and keep docs and code aligned. Docs state what the pack does now, never
  past designs or prototypes.
- Commit messages use Conventional Commits, for example `docs: define the rules grammar`.

## Runtime/Tooling Preferences

- Node LTS and pnpm. No npm, yarn or Bun lockfiles.
- Biome, Vitest, and standard GitHub Actions for focused CI.
- No automatic deployment or publishing without a release decision.

## Content & Licensing

- Code is MIT. Ship only SRD 5.2.1 content, with its CC BY 4.0 attribution, and original content.
  Never commit proprietary sourcebook text; GMs import books they own into their own vault.
- Do not copy private campaign data, proprietary assets, credentials or personal infrastructure
  configuration from any prototype.

## Testing & QA

- Quote the SRD 5.2.1 text beside the code and tests that implement it; the quoted text decides the
  expected result.
- Use fixtures from SRD 5.2.1 or original homebrew. Test that published and homebrew definitions
  with the same mechanics execute identically, and that reflavoured variants give the same outcome.
- Test that unreadable input is reported as unresolved.
- Keep tests in proportion to the change; no coverage threshold.
