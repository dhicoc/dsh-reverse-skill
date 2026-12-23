# Distribution channel research (B2)

Date: 2026-12-23

## npm.org status

`npm view @dhicoc/dsh-reverse-skill versions --registry=https://registry.npmjs.org`
returns `['1.0.2', '1.0.3', '1.0.4', '1.0.5']`. All four versions already carry
the deprecation notice pointing to GitHub:

> Incompatible with DSH 0.2.0-rc.2 and no longer maintained on npm. Install
> from GitHub instead: `dsh plugin add github:dhicoc/dsh-reverse-skill`

No additional `npm deprecate` calls are needed; new releases remain blocked by
npm's dual-use content scan.

## GitHub Packages feasibility

Anonymous GET `https://npm.pkg.github.com/@dhicoc%2fdsh-reverse-skill` returns
**404** (unauthenticated clients cannot read even public GitHub Packages npm
registries; a `read:packages` token is required). Requiring every end user to
configure a GitHub token makes it unsuitable as a public distribution channel.

## Decision

**Keep GitHub-only distribution.** `github:dhicoc/dsh-reverse-skill#<tag>` is
the single supported install method; `latest` dist-tag semantics are provided
by the Releases page and the version matrix in README.md.
