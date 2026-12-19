# Engineering guidance

Read [docs/architecture.md](docs/architecture.md) and hob's
[AGENTS.md](https://github.com/hobvtt/hob/blob/main/AGENTS.md); hob's rules apply here too.

- This is an ordinary hob extension. Use only hob's public extension API; if the pack needs more,
  propose a general primitive in hob.
- Grow coverage by widening the grammar and reusing rule elements. Never special-case a named spell,
  feature or item, and never add a second execution path for homebrew.
- Quote the SRD 5.2.1 text beside the code and tests that implement it. The quoted text decides the
  expected result. A rule the engine can't run is unresolved, never approximated.
- Keep presentation out of mechanics: emit semantic outcomes, never visuals, audio or timing.
- Ship only SRD 5.2.1 and original content, with the CC BY 4.0 attribution. Never commit
  proprietary book content.
- Docs state what the pack does now. Never document past designs or prototypes.
