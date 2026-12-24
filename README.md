# dsh-reverse-skill

[简体中文](README.zh-CN.md)

[![awesome · DSH plugin](https://awesome-dsh-plugin.com/badge.svg)](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)

> **Distribution: GitHub only. The npm registry is unsupported.**
>
> `@dhicoc/dsh-reverse-skill` on npm.org is a legacy 1.0.x artifact whose peer
> (`@deepseek-ai/dsh-skill ^0.0.1-rc.1`) is rejected by current DSH's compatibility
> preflight. It will receive no further releases. **Do not use `npm install` or the
> bare package name.**

The complete [reverse-skill](https://github.com/zhaoxuya520/reverse-skill) catalog
(MIT) — **88 `SKILL.md` documents** (`skills/` 46 + `CTF-Sandbox-Orchestrator/` 42)
— packaged as a DSH Cordis plugin. Precompiled `lib/` ships in the repo; no build
step is needed on install.

## Install

```bash
# Track main (latest commit)
dsh plugin add github:dhicoc/dsh-reverse-skill

# Pin a release tag (reproducible, recommended)
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.2
```

Add `--profile <name>` for a specific profile (usually `web` for the browser UI;
the desktop app manages `desktop` through its built-in plugin manager).

### Why GitHub only

- npm.org holds only 1.0.2–1.0.5, all pinning `@deepseek-ai/dsh-skill: ^0.0.1-rc.1`
  — rejected at preflight on DSH ≥ 0.2.0.
- From 1.1.x onward, staged npm publishes were blocked by npm's dual-use content
  scan (see [`DISCLOSURE`](./DISCLOSURE) and `contentPolicy` in `package.json`).
- The GitHub path uses `git` plus the committed `lib/` artifacts, so the
  compatibility check passes against the repository's own `package.json`.

### Upgrade / downgrade / rollback

GitHub distribution has no `latest` dist-tag — the version is the tag:

```bash
# Upgrade to a release
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.2
# Roll back
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.0
# Track main
dsh plugin add github:dhicoc/dsh-reverse-skill
```

Re-running the command replaces the installed package; uninstalling first is
unnecessary. Restart the app (or reload the Web UI) to recompose the profile, then
verify the plugin line is active:

```bash
dsh --profile <your-profile> --dump-config | grep reverse-skill
```

`cordis.patch.yml` inserts the `reverse-skill` Cordis plugin into the profile on
startup; it registers all 88 skills via `ctx.skills.registerProvider(...)`.

### Verified DSH versions

`npm test` runs `check:compat`, which validates the table below against
`package.json`. Versions outside the declared range are untested; please report a
compatibility issue before widening the range yourself.

| DSH version | Status | Notes |
| --- | --- | --- |
| 0.1.7-rc.2 | ✅ compatible | early 0.1 line |
| 0.2.0-rc.1 | ✅ compatible | |
| 0.2.0-rc.2 | ✅ compatible | original target seam |
| 0.2.2-rc.3 | ✅ compatible | |
| 0.3.0-rc.1 | ✅ compatible | peer covers 0.3 line (issue #9 fix) |

Peers: cordis `>=4.0.4 <5.0.0` (optional, type-only import), dsh-skill
`^0.2.0-rc.2 || ^0.3.0-rc.1`, `engines.dsh >=0.1.7-rc.2`.

### Skill content language

Bundled skill prompts are primarily in Chinese, with mixed English trigger
keywords in key skills (router, IDA, APK, JS, pwn, pentest-tools).

### Optional: preset fallback

The `skills/` and `CTF-Sandbox-Orchestrator/` trees can be mounted directly as
`customSkillDirs` without installing the plugin:

```yaml
skills:
  local:
    customSkillDirs:
      - "./dsh-reverse-skill/skills"
      - "./dsh-reverse-skill/CTF-Sandbox-Orchestrator"
```

The plugin path is recommended: its recursive scanner discovers the router and
nested sub-skills (e.g. `pentest-tools/src-hunter`), while dsh's flat preset
discovery misses nested skills.

## Scope

This repository is intended for **authorized** reverse engineering, penetration
testing, and security research. It bundles dual-use content (see
[`DISCLOSURE`](./DISCLOSURE)). Upstream project:
[zhaoxuya520/reverse-skill](https://github.com/zhaoxuya520/reverse-skill).

## Report an issue

Use [GitHub Issues](https://github.com/dhicoc/dsh-reverse-skill/issues). For a
compatibility report, include your DSH version, plugin version, install source
(GitHub tag / main / hub), profile, Node version, and the exact error message.

## License

[MIT License](LICENSE). Content copyright belongs to the upstream authors and
contributors; this repository adds the DSH packaging and adapter layer.
