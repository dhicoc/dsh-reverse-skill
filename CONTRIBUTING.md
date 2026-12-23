# Contributing

Thanks for helping maintain `dsh-reverse-skill`. This repository packages the
upstream [reverse-skill](https://github.com/zhaoxuya520/reverse-skill) catalog
as a DSH Cordis plugin.

## Local development

```bash
npm ci
npm test            # tsc + check:compat + _selftest.mjs
```

`npm test` validates: TypeScript build, compatibility metadata (including the
README version matrix), the dynamically counted 88-skill catalog, BOM/CRLF and
block/folded-scalar frontmatter parsing, cancellation, unique names, and
non-empty descriptions.

## Rules for every PR

1. **Commit `lib/` whenever `src/` changes.** GitHub installs consume the
   committed `lib/index.js` directly (no build step on install). CI enforces
   `git diff --exit-code lib/` after `npm test`.
2. **Keep compatibility metadata coherent.** `package.json#dshReleases`,
   `peerDependencies`, `engines.dsh`, and the version matrix in both `README.md`
   and `README.zh-CN.md` are checked by `npm run check:compat`.
3. **Routing changes go through `skills/config/routing.json`** — the single
   source of truth. CI validates its priority coverage and referenced skill
   files; see [skills/CONTRIBUTING.md](skills/CONTRIBUTING.md) for upstream skill
   format rules.
4. **Upstream syncs are read-only first.** Run `npm run sync:upstream` to see
   the A/D/M diff against `upstream/main`, then review before pulling content
   in. Note the upstream commit hash in the PR description.
5. **Skill content stays verbatim** from upstream where possible; the DSH
   adapter lives in `src/index.ts` and the packaging scripts.

## Releasing

Push a `v*` tag matching `package.json#version`. The `release.yml` workflow
verifies the version, runs `npm test`, and creates the Release with the
GitHub-only install command. Distribution is GitHub-only; see [README.md](README.md).

## Notes

Architecture and decision records live in [docs/README.md](docs/README.md)
and `.agents/notes/`.
