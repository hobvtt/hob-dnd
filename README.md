# Hob D&D

The D&D 2024 rules pack for [hob](https://github.com/hobvtt/hob). Write homebrew the way the
rulebooks are written, and it plays exactly like published content: hob reads the grammar of D&D
rules and simulates SRD 5.2.1 and your own creations through one path.

**Status:** pre-release architecture and initial development. No supported release yet.

## Development

You need Node 26 (LTS) with corepack, which provides the pnpm version in `package.json`.

```sh
corepack enable
pnpm install
pnpm check             # Biome lint and format check (pnpm fix writes fixes)
pnpm typecheck
pnpm test
```

See [architecture](docs/architecture.md) and [contributor guidance](AGENTS.md).

This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of
the Coast LLC, available at <https://www.dndbeyond.com/srd>. The SRD 5.2.1 is licensed under the
Creative Commons Attribution 4.0 International License, available at
<https://creativecommons.org/licenses/by/4.0/legalcode>.

Hob D&D's own code is MIT licensed ([LICENSE](LICENSE)).
