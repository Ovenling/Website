# Starship preset reference fixtures

The twelve TOML files are unmodified upstream presets from Starship commit
`471858d98097fff4e35c113582e52458b29a440e` (11 September 2026), copied from
[`docs/public/presets/toml`](https://github.com/starship/starship/tree/471858d98097fff4e35c113582e52458b29a440e/docs/public/presets/toml).
Their Git blob hashes were verified against that revision before adding them.
The upstream ISC license is included in `LICENSE`.

These files are test data only. They are not shipped in the application, and
their commands, imports and schema URL are never executed or fetched.

Eight presets have explicit colors/styles and exercise import, every-field edits,
and re-export. Bracketed Segments, Nerd Font Symbols, No Empty Icons, and No Runtime
Versions contain no explicit colors: they receive a specific explanation instead
of an invented palette. This does not test native Starship rendering or assert
that the preview reproduces each preset's runtime layout.
