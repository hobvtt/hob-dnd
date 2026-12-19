# Hob D&D — architecture

Hob D&D is the D&D 2024 rules pack for [hob](https://github.com/hobvtt/hob): an ordinary hob
extension in TypeScript, built on `@hobvtt/rules` and `@hobvtt/wiki`, with no special access to hob's
core. Read hob's [architecture](https://github.com/hobvtt/hob/blob/main/docs/architecture.md) first.

## Goal

Homebrew is mechanically indistinguishable from published content. Hob D&D owns a grammar for the
language of D&D rules. RAW-style text (a spell, a class feature, a magic item, a creature's action)
compiles into executable rule elements, so homebrew written in the style and grammar of the official
rules is interpreted and simulated exactly like them, with no code and no special syntax.

## What the pack owns

- **The grammar.** Readers for D&D rules prose that compile sentences into rule elements. Each
  compiled block records the sentence it came from. A sentence the grammar can't read is listed as
  unresolved; at the table play pauses for the GM. Widening the grammar to read a new phrasing is
  the normal way coverage grows, and an agent can do it.
- **Vocabulary and note types.** Creatures (stat blocks in the community Fantasy Statblocks format),
  characters, spells, items, features, conditions, with their schemas and wiki templates.
- **Rule elements and policies.** Attacks, saves, ability checks, damage and resistances, conditions,
  resources, concentration, reactions, areas, cover, and environment interactions (traps, detection
  including passive checks, locks, disarming) built on hob's game-neutral primitives. Mechanics code
  never names a feature; it reads a form's data.
- **The turn driver.** Initiative and turn rules, with step-wise resolution: at each trigger point
  (a hit, damage taken, a spell cast, leaving reach) the action pauses for reactions such as Shield
  or Counterspell, then resumes from the state they leave.
- **Optional rules** as pages a campaign switches on.
- **Semantic outcomes** for presentation: stable action ids, source, targets or point, the actual
  mechanical area and the result facts a host may show. Presentation never changes a roll, an area,
  a target or timing.

## Content

The repository ships only SRD 5.2.1 (CC BY 4.0, with its required attribution) and original
content. A GM imports books they own into their own vault; the pack reads them through the same
readers and runtime, and never redistributes them. Published and homebrew pages share one path.

## Correctness

Rules as written outrank the code. Rule code and tests quote the SRD 5.2.1 text they implement,
and a test's expected result is what the quoted text does. A mechanic the engine can't yet run is
unresolved, never approximated.

## First slice

Compile and run an attack with seeded dice; Shield as a reaction that pauses the turn and turns a
hit into a miss; and an original reactive homebrew item written in RAW style that compiles and plays
like printed content, headless from the CLI and at the table.

## Development

TypeScript, strict, native ESM, pnpm, Biome, Vitest; published as an extension package. Adopt
dependencies only when a slice needs them.
