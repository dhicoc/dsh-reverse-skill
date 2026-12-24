# DSH Compatibility

## How DSH decides compatibility

`package.json` carries three related declarations:

1. `engines.dsh` — when present, DSH's compatibility gate uses this floor
   (`>=0.1.7-rc.2`) as the primary decision.
2. `peerDependencies` — `@deepseek-ai/dsh-skill` (`^0.2.0-rc.2 || ^0.3.0-rc.1`)
   defines the skill-seam contract; `@deepseek-ai/cordis` (`>=4.0.4 <5.0.0`,
   optional) is a type-only import with no runtime value dependency.
3. `dsh.compatibility.dshReleases` — the explicit per-release verified list.

`npm run check:compat` enforces consistency across all three plus the version
matrices in `README.md` and `README.zh-CN.md`.

## Verifying a new DSH version

```bash
npm ci
npm run check:compat
npm test
# Optional: compile and self-test against the widest declared peer upper bound
npm install --no-save '@deepseek-ai/cordis@~4.2.0' '@deepseek-ai/dsh-skill@^0.3.0-rc.1'
npm run build && node _selftest.mjs
npm ci   # restore devDependencies
```

If all pass, add the new DSH version to `dshReleases` and both README matrices,
bump the plugin version, and tag `v*`.

Note: `engines.dsh` (`>=0.1.7-rc.2`) and `dsh-skill` peer (`^0.3.0-rc.1`) already admit DSH 0.3.0-rc.x patches such as `0.3.0-rc.4` (verified by installing `v1.3.2` into a DSH 0.3.0-rc.4 desktop profile). `dshReleases` stays the explicit list of releases individually verified with `check:compat`.

## Automated radar

`.github/workflows/compat-radar.yml` runs weekly and on `workflow_dispatch`;
it opens or updates a single `compat` issue when npm publishes a new
`dsh-skill` / `cordis` version outside the declared peer ranges.

Decision history: [.agents/notes/implemented/bug-fix/2026-12-13-dsh-030-compat.md](../.agents/notes/implemented/bug-fix/2026-12-13-dsh-030-compat.md)
and [.agents/notes/implemented/process/2026-12-20-plugin-hardening.md](../.agents/notes/implemented/process/2026-12-20-plugin-hardening.md).
