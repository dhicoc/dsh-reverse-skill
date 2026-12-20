# Agent Note: Harden the reverse-skill DSH bundle (7 low-risk optimizations)

Status: implemented

## Problem

The plugin (`@dhicoc/dsh-reverse-skill` v1.2.2) had no CI, hardcoded catalog counts, a stale peer example in its README, and an untested folded-scalar branch in its frontmatter parser. Issue #9 (bundle silently skipped on DSH 0.3) had shown that compatibility metadata drift reaches users. The maintainer asked for step-by-step hardening that does not break the plugin.

## Decision

Seven changes, each verified by `npm test` before moving to the next:

1. **Dynamic skill count** — `_selftest.mjs` now walks `skills/` and `CTF-Sandbox-Orchestrator/` to count SKILL.md files instead of the literal `88`. Confirmed the real total is 88 (46 + 42), so the literal was correct but brittle.
2. **CI** — added `.github/workflows/ci.yml`: Node 20/22 matrix runs `npm test`; a separate manifest job runs the compatibility gate.
3. **Upstream sync report** — `scripts/sync-upstream.mjs` (exposed as `npm run sync:upstream`) diffs the bundled trees against `upstream/main` and prints an A/D/M report with an explicit direction legend. Read-only: it never writes or merges.
4. **Shared compatibility gate** — `scripts/check-compat.mjs` (exposed as `npm run check:compat`) asserts every `dshReleases` entry, both peer ranges, and `engines.dsh`. Wired into `npm test` AND the CI manifest job, so local and CI use one logic.
5. **Frontmatter fix found by a new test** — added a `>-` folded-scalar fixture; it failed with `folded line one folded line two\n second paragraph` (extra leading space after the paragraph break). Fixed `readBlockScalar` in `src/index.ts` to track `afterBlank` so a line after a blank gets no folding space. Recompiled `lib/index.js`.
6. **Description quality floor** — selftest now requires >=10 substantive characters (punctuation/symbols stripped). The shortest real description is ~38 chars, so the threshold is deliberately loose.
7. **README version matrix** — corrected the stale peer example (`~4.0.4` / `^0.2.0-rc.2` → the real dual ranges) and added a verified-DSH-version table pointing at the compat gate.

## Alternatives considered

- **Keep the hardcoded 88 and just fix the README** — rejected: upstream adds/removes skills; a literal count makes the test fail on a legitimate content sync (or pass while the pack silently shrinks).
- **Put the compatibility assertions inline in CI (as first drafted)** — rejected: local `npm test` would not run them, so a maintainer could pass locally and fail in CI. Extracting a shared script keeps one source of truth.
- **Tighten description checks to a high minimum (e.g. 30 chars)** — rejected: upstream content varies; a loose floor catches broken frontmatter without rejecting terse-but-valid skills.
- **Auto-merge upstream changes in the sync script** — rejected: the maintainer is the upstream owner and must decide what to pull; the script is deliberately read-only.
- **Skip the folded-scalar test because `>` was assumed equivalent to `|`** — rejected: writing the test exposed a real rendering bug, which is exactly why the test was added first.

## Consequences

- `npm test` now gates compile + compatibility metadata + catalog/frontmatter/description quality on every change and in CI on Node 20/22.
- Bundled skills remain 88; no skill content changed, so routing behavior is unchanged except the corrected folded-scalar rendering (strictly a bug fix).
- New maintainer commands: `npm run check:compat`, `npm run sync:upstream`.
- Version bumped to 1.3.0 and released via the existing GitHub-only channel (npm is unsupported for this package).
