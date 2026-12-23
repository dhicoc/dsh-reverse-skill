# Changelog

All notable changes to this DSH plugin packaging are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

- Phase 3 maintenance: broadened optional cordis peer, bidirectional compatibility
  metadata checks, routing single-source-of-truth CI check, governance docs.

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

[Unreleased]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.3.1...HEAD
[1.3.1]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/dhicoc/dsh-reverse-skill/compare/v1.2.1...v1.2.2
