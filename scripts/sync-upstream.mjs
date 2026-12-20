#!/usr/bin/env node
/**
 * Read-only upstream sync report for dsh-reverse-skill.
 *
 * Compares the bundled skills/ and CTF-Sandbox-Orchestrator/ trees against the
 * upstream reverse-skill main branch, and prints what changed since the local
 * sync point. It NEVER writes files or merges: the maintainer decides what to
 * pull in. Usage:
 *
 *   node scripts/sync-upstream.mjs [upstreamRef]   # default: upstream/main
 *
 * Requires the `upstream` git remote (added once:
 *   git remote add upstream https://github.com/zhaoxuya520/reverse-skill.git).
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const REF = process.argv[2] || 'upstream/main'
const TREE_DIRS = ['skills', 'CTF-Sandbox-Orchestrator']

function git(args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  } catch (e) {
    console.error('git ' + args.join(' ') + ' failed: ' + (e.stderr || e.message).toString().trim())
    process.exit(1)
  }
}

if (!existsSync(ROOT + '/.git')) {
  console.error('not a git checkout: ' + ROOT)
  process.exit(1)
}

// Locate the last upstream commit merged into this plugin (recorded in the
// compatibility note, or passed explicitly as upstreamRef's merge-base).
const head = git(['rev-parse', '--short', 'HEAD']).trim()
let upstreamHead
try {
  upstreamHead = git(['rev-parse', '--short', REF]).trim()
} catch {
  console.error(`ref ${REF} not found; run: git fetch upstream`)
  process.exit(1)
}

console.log(`local plugin HEAD : ${head}`)
console.log(`upstream ${REF.padEnd(13)}: ${upstreamHead}`)
console.log('')
console.log('Status legend (diff direction: upstream -> local plugin):')
console.log('  A = present LOCALLY, absent upstream (local addition; keep on sync)')
console.log('  D = present UPSTREAM, absent locally (candidate to pull in)')
console.log('  M = differs between the two (review before overwriting local)')
console.log('')

// Full upstream tree diff for the two bundled directories, restricted to
// SKILL.md and the support files the plugin actually ships.
let diff
try {
  diff = git(['diff', '--name-status', `${REF}`, 'HEAD', '--', ...TREE_DIRS])
} catch {
  diff = ''
}
const changed = diff.trim().split('\n').filter(Boolean)
if (changed.length === 0) {
  console.log('No differences in bundled trees (skills/ and CTF-Sandbox-Orchestrator/).')
} else {
  const byStatus = {}
  for (const line of changed) {
    const [status, ...rest] = line.split('\t')
    ;(byStatus[status] ||= []).push(rest.join('\t'))
  }
  for (const [status, files] of Object.entries(byStatus)) {
    console.log(`${status} (${files.length}):`)
    for (const f of files) console.log('  ' + f)
  }
}
console.log('')
console.log('Read-only report: no files changed. Review the diff before merging,')
console.log('then run: npm test && git add <files> && git commit')
