# Changelog

All notable changes to this DSH plugin packaging are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.3.2] - 2026-12-23

### Added
- English `README.md` restored with install commands, GitHub-only explanation,
  verified DSH version matrix, and upgrade/rollback instructions.
- Issue Forms (compatibility, bug report), PR template, semantic labels, and
  automated `dsh-plugin-hub` report triage.
- Weekly `compat-radar.yml` workflow and automated `release.yml`.
- `check-compat` bidirectional validation (dshReleases vs engines.dsh floor and
  both README matrices); `routing.json` single-source-of-truth CI check.
- Governance docs: `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`,
  `docs/compatibility.md`, `docs/troubleshooting.md`, `docs/distribution-research.md`.
- Dependabot (`github-actions`) and full commit SHA pinning for all Actions.

### Changed
- `@deepseek-ai/cordis` peer broadened to `>=4.0.4 <5.0.0` and marked optional
  (type-only import).
- CI Node matrix `[20, 22, 24]`; added `compat-upper-bound` and `skills-checks`
  jobs; enforced committed `lib/` sync.
- Fixed numeric drift in `DISCLOSURE` (87→88), `README.zh-CN.md` (star badge,
  install tag), `_selftest.mjs` and `.npmignore` comments; `LICENSE` credits
  the DSH adapter layer.

## [1.3.1] - 2026-12-22

### Fixed
- Extended `@deepseek-ai/cordis` peer to `~4.0.4 || ~4.1.0 || ~4.2.0` and added
  the `4.1.0` assertion to `check-compat` (issue #33).
- English `README.md` restored as the primary homepage; Chinese version kept as
  `README.zh-CN.md` (PR #35, closes #34).

## [1.3.0] - 2026-12-20

### Added
- CI (Node 20/22 matrix + compatibility manifest gate).
- `npm run check:compat` shared compatibility gate and `npm run sync:upstream`
  read-only upstream diff report.
- Folded-scalar (`>-`) frontmatter test and parser fix.
- Dynamic SKILL.md count in `_selftest.mjs`; description quality floor;
  verified DSH version matrix in README.

## [1.2.2] - 2026-12-13

### Fixed
- Declared DSH 0.3.0-rc.1 compatibility (peer `@deepseek-ai/dsh-skill`
  `^0.2.0-rc.2 || ^0.3.0-rc.1`, cordis `~4.0.4 || ~4.2.0`,
  `dshReleases` 0.3.0-rc.1 compatible, `engines.dsh >=0.1.7-rc.2`) — issue #9.

## [1.2.1]

### Added
- Upstream sync to `b972ad0`, 88 bundled SKILL.md documents.

[Unreleased]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.3.2...HEAD
[1.3.2]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.2.1...v1.2.2
