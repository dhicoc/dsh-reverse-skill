#!/usr/bin/env node
/**
 * Validate the DSH compatibility metadata in package.json.
 *
 * Issue #9 was a bundle silently skipped because the peer range only covered
 * the 0.2 line. This gate makes the required declarations explicit and fails
 * loud, locally (npm test) and in CI, before a user hits the compatibility
 * gate. No network, no filesystem writes.
 */
import { readFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
const req = (cond, msg) => {
  if (!cond) {
    console.error('FAIL: ' + msg)
    process.exitCode = 1
  }
}

const floor = (pkg.engines?.dsh || '').match(/^>=(\d+\.\d+\.\d+(?:-rc\.\d+)?)/)
req(!!floor, 'engines.dsh floor missing (expected >=x.y.z)')

req(pkg.dsh?.bundle?.patch, 'dsh.bundle.patch must point at cordis.patch.yml')
const rel = pkg.dsh?.compatibility?.dshReleases || {}
const keys = Object.keys(rel)
req(keys.length > 0, 'dshReleases must not be empty')

// Bidirectional consistency: every declared release must be "compatible" and
// must be >= the engines.dsh floor. New DSH releases are added here, not by
// silently widening engines.
const cmp = (ver, base) => {
  const a = ver.match(/^(\d+)\.(\d+)\.(\d+)/)
  const b = base.match(/^(\d+)\.(\d+)\.(\d+)/)
  if (!a || !b) return -1
  for (let i = 1; i <= 3; i++) {
    const d = +a[i] - +b[i]
    if (d !== 0) return d
  }
  return 0
}
for (const [ver, status] of Object.entries(rel)) {
  req(status === 'compatible', `dshReleases[${ver}] must be "compatible"`)
  if (floor) req(cmp(ver, floor[1]) >= 0,
    `dshReleases[${ver}] is below engines.dsh floor ${floor[1]}`)
}

// Both READMEs must list exactly the same verified DSH versions as
// dshReleases, so the user-visible matrix can never drift from package.json.
for (const name of ['README.md', 'README.zh-CN.md']) {
  let text = ''
  try { text = readFileSync(new URL(name, root), 'utf8') } catch { req(false, `${name} missing`); continue }
  const rowVersions = new Set()
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\|\s*(\d+\.\d+\.\d+(?:-rc\.\d+)?)\s*\|/)
    if (m) rowVersions.add(m[1])
  }
  const declared = new Set(keys)
  const missing = [...declared].filter(v => !rowVersions.has(v))
  const extra = [...rowVersions].filter(v => !declared.has(v))
  req(missing.length === 0, `${name} version matrix missing: ${missing.join(', ')}`)
  req(extra.length === 0, `${name} version matrix has undeclared rows: ${extra.join(', ')}`)
}

const skillPeer = pkg.peerDependencies?.['@deepseek-ai/dsh-skill'] || ''
req(/0\.2\.0-rc\.2/.test(skillPeer), 'peer dsh-skill must cover the 0.2 line')
req(/0\.3\.0-rc\.1/.test(skillPeer), 'peer dsh-skill must cover the 0.3 line')
// cordis is a type-only import (no runtime value dependency), so its peer is
// intentionally a broad 4.x range marked optional rather than an enumeration
// of minor versions that had to be updated for every DSH release (issue #33).
const cordisPeer = pkg.peerDependencies?.['@deepseek-ai/cordis'] || ''
req(/>=4\.0\.4\s*<5\.0\.0/.test(cordisPeer), 'peer cordis must cover the full 4.x range (>=4.0.4 <5.0.0)')
req(pkg.peerDependenciesMeta?.['@deepseek-ai/cordis']?.optional === true,
    'peer cordis must be marked optional (type-only import)')

if (process.exitCode) console.error('compatibility metadata INVALID')
else console.log('compatibility metadata OK')
