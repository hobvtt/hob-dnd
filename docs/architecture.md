# Hob D&D — architecture

## Architecture

- Own D&D-specific vocabulary, rule resolution, content grammar and semantic compilation into executable mechanics.
- Consume Hob Rules and Hob Wiki through public interfaces where needed. Remain usable headlessly without the VTT.
- Evaluate dnd-srd-engine, the existing generic kernel and typed rule elements with representative RAW scenarios. Reuse maintained upstream solutions where suitable.
- Compile standard RAW prose and mechanically compatible homebrew through the same readers, validators and runtime. Unsupported or ambiguous mechanics produce diagnostics or explicit GM adjudication, never silent approximations.
- AI-assisted authoring is optional; validated mechanics execute without model calls.
- Distribute only legally permitted SRD 5.2.1 content with required CC BY 4.0 attribution, and original or properly licensed fixtures. No proprietary sourcebooks.

First slice: compile a simple attack and original homebrew damage rider; then prove interruptible resolution with Shield or Counterspell.

## Development baseline

Use a minimal TypeScript/pnpm setup, strict types, native ESM, standard package exports and focused CI. Adopt dependencies only when the first slice needs them. License selection and compatibility must be confirmed before importing prototype code or publishing packages.
