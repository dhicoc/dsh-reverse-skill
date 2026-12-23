# Security Policy

## Scope

This repository packages the upstream dual-use `reverse-skill` catalog for DSH.
It contains documentation, references, and helper scripts for authorized
reverse engineering, penetration testing, and security research. See
[`DISCLOSURE`](./DISCLOSURE) for the full content disclosure.

## Reporting a vulnerability

For vulnerabilities in the **DSH packaging layer** (`src/index.ts`, build
scripts, workflows) or suspected misuse of the packaged content:

- Prefer GitHub's **Private Vulnerability Reporting** on this repository
  (Security → Report a vulnerability), so details stay out of public Issues.
- Include: affected version/tag, reproduction steps, and impact.

For bugs in **upstream skill content or scripts**, report to
[zhaoxuya520/reverse-skill](https://github.com/zhaoxuya520/reverse-skill/issues).

## Supported versions

Only the latest `v*` GitHub release is supported. npm.org 1.0.x artifacts are
legacy and unsupported.
