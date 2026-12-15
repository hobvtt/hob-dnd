# Hob D&D — architecture

## Architecture

- Own D&D-specific vocabulary, rule resolution, content grammar and semantic compilation into executable mechanics.
- Consume Hob Rules and Hob Wiki through public interfaces where needed. Remain usable headlessly without the VTT.
- Evaluate dnd-srd-engine, the existing generic kernel and typed rule elements with representative RAW scenarios. Reuse maintained upstream solutions where suitable.
- Compile standard RAW prose and mechanically compatible homebrew through the same readers, validators and runtime. Unsupported or ambiguous mechanics produce diagnostics or explicit GM adjudication, never silent approximations.
- AI-assisted authoring is optional; validated mechanics execute without model calls.
- Distribute only legally permitted SRD 5.2.1 content with required CC BY 4.0 attribution, and original or properly licensed fixtures. No proprietary sourcebooks.

First slice: compile a simple attack and original homebrew damage rider; then prove interruptible resolution with Shield or Counterspell.

## Flavour is free and interactive environments

Support presentation-only reflavouring independently of mechanical homebrew. Give compiled actions stable semantic identifiers and structured outcomes suitable for an external presentation resolver (source, targets/point, mechanical area, permitted result facts; host owns audience projection). Do not hardcode spell visuals or require rendering, audio, AI or animation completion. A normal Fireball, fireworks variants and a silent white-hot micro-sun with delayed detonation are the same mechanical definition; angry-chicken Magic Missile uses the same missile rules and targeting. Cosmetic size/color/speed/asset/audio changes never affect area, rolls, damage type, resources, targeting or timing. Use actual SRD mechanics when compiling and resolving; preserve GM adjudication for ambiguity.

Provide reusable D&D rule elements for traps, detection (including applicable passive checks), disarming/bypass, opening/locking and relevant ability checks, saves, damage and conditions as needed by actual supported RAW. Consume host-provided spatial/interaction events through the game-neutral kernel; avoid special-case trap/door names, patrol simulation or a second homebrew execution path. Host controls automation policy and secrecy. Prove equivalent official/homebrew mechanical execution and presentation-independent results using focused fixtures and legally redistributable content.

## Development baseline

Use a minimal TypeScript/pnpm setup, strict types, native ESM, standard package exports and focused CI. Adopt dependencies only when the first slice needs them. License selection and compatibility must be confirmed before importing prototype code or publishing packages.
