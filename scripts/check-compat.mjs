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

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const req = (cond, msg) => {
  if (!cond) {
    console.error('FAIL: ' + msg)
    process.exitCode = 1
  }
}

req(pkg.dsh?.bundle?.patch, 'dsh.bundle.patch must point at cordis.patch.yml')
const rel = pkg.dsh?.compatibility?.dshReleases || {}
req(rel['0.1.7-rc.2'] === 'compatible', 'dshReleases must declare 0.1.7-rc.2 compatible')
req(rel['0.2.0-rc.1'] === 'compatible', 'dshReleases must declare 0.2.0-rc.1 compatible')
req(rel['0.2.0-rc.2'] === 'compatible', 'dshReleases must declare 0.2.0-rc.2 compatible')
req(rel['0.3.0-rc.1'] === 'compatible', 'dshReleases must declare 0.3.0-rc.1 compatible')

const skillPeer = pkg.peerDependencies?.['@deepseek-ai/dsh-skill'] || ''
req(/0\.2\.0-rc\.2/.test(skillPeer), 'peer dsh-skill must cover the 0.2 line')
req(/0\.3\.0-rc\.1/.test(skillPeer), 'peer dsh-skill must cover the 0.3 line')
const cordisPeer = pkg.peerDependencies?.['@deepseek-ai/cordis'] || ''
req(/4\.0\.4/.test(cordisPeer), 'peer cordis must cover the 4.0 line')
req(/4\.1\.0/.test(cordisPeer), 'peer cordis must cover the 4.1 line used by DSH 0.2.2-rc.3')
req(/4\.2\.0/.test(cordisPeer), 'peer cordis must cover the 4.2 line used by DSH 0.3')
req(/>=0\.1\.7-rc\.2/.test(pkg.engines?.dsh || ''), 'engines.dsh floor missing')

if (process.exitCode) console.error('compatibility metadata INVALID')
else console.log('compatibility metadata OK')
