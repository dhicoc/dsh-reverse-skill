# Troubleshooting

## `npm error 404 Not Found - PUT .../@dhicoc%2fdsh-reverse-skill`

npm.org is permanently unsupported for this package (only legacy 1.0.2–1.0.5
exist, with an incompatible peer). Install from GitHub:

```bash
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.2
```

Replace `v1.3.2` with the latest tag from [Releases](https://github.com/dhicoc/dsh-reverse-skill/releases).

## Bundle skipped / compatibility gate

1. Confirm your DSH version against the [version matrix](../README.md#verified-dsh-versions).
2. Check `engines.dsh`, `peerDependencies`, and `dshReleases` in `package.json`.
3. Verify the active profile and that the GitHub spec (not the bare npm name)
   was installed:

```bash
dsh --profile <your-profile> --dump-config | grep reverse-skill
```

See [compatibility.md](compatibility.md) for the verification procedure.

## Desktop vs Web profile

- Browser UI is usually `--profile web`.
- Desktop app manages `desktop` via its built-in plugin manager; restart the
  app after installing or upgrading.

## Upgrade / downgrade / rollback

Re-run the install command with the target tag — no uninstall needed:

```bash
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.2   # upgrade
dsh plugin add github:dhicoc/dsh-reverse-skill#v1.3.0   # rollback
dsh plugin add github:dhicoc/dsh-reverse-skill          # track main
```

## Skill count mismatch

The bundled catalog has **88 `SKILL.md` documents** (`skills/` 46 +
`CTF-Sandbox-Orchestrator/` 42). `_selftest.mjs` counts them dynamically;
run `npm test` to see the exact current count.

## Still stuck?

Open a [compatibility issue](https://github.com/dhicoc/dsh-reverse-skill/issues/new?template=compatibility.yml)
with DSH version, plugin install source, profile, Node version, and the exact
error output.
