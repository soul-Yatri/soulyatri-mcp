// Run offline by default. --live reads only the fixed public examples, without credentials.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = name => JSON.parse(readFileSync(new URL('./examples/' + name + '.json', import.meta.url), 'utf8'))
const full = read('mumbai-full')
const guide = read('kundali-api')
const answers = read('field-checks')
const { checks, example, calculator, index, chart } = answers
const base = 'https://www.soulyatri.com/kundali-json/example/'
const args = process.argv.slice(2)
const live = args.includes('--live')
const keys = args.filter(arg => arg !== '--live')
const match = keys.length ? checks.filter(t => t.section === keys[0]) : checks

if (!match.length || keys.length > 1 || args.length !== keys.length + Number(live)) {
  console.error('Usage: node verify-fields.mjs [section] [--live]\nSections: ' + Object.keys(guide.sections).join(', '))
  process.exit(1)
}

assert.equal(index, base + 'index.json')
assert.equal(calculator, full.about.citation.url)
assert.equal(chart, guide.fullExample)
assert.equal(guide.fieldChecks, 'https://raw.githubusercontent.com/soul-Yatri/soulyatri-mcp/main/examples/field-checks.json')
assert.equal(guide.sampleIndex, index)
assert.deepEqual(checks.map(t => t.section).sort(), Object.keys(guide.sections).sort())
assert.equal(checks.length, 17)
assert.equal(checks.reduce((n, t) => n + Object.keys(t.expected).length, 0), 60)

// Forwarding just the answer key must preserve the same attribution as the excerpt.
for (const key of ['citation', 'license', 'credits']) {
  assert.ok(Object.hasOwn(answers, key), key)
  assert.deepEqual(answers[key], full.about[key], 'Answer key / ' + key)
}
if (live) {
  const url = base + 'field-checks.json'
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) })
  assert.equal(response.status, 200, url)
  assert.deepEqual(await response.json(), answers, 'The two public answer keys must match')
}

function verifyFields(check, data) {
  for (const key of ['citation', 'license', 'credits', 'conventions']) {
    assert.deepEqual(data.about[key], full.about[key], check.section + ' / ' + key)
  }
  for (const [pointer, expected] of Object.entries(check.expected)) {
    assert.ok(pointer.startsWith('/' + check.section + '/'), pointer)
    let node = data
    for (const part of pointer.slice(1).split('/')) {
      const key = part.replaceAll('~1', '/').replaceAll('~0', '~')
      assert.ok(node != null && Object.hasOwn(node, key), pointer)
      node = node[key]
    }
    assert.deepEqual(node, expected, pointer)
  }
}

// Check the explanations as well as the field values. Use this fixed chart only.
const sav = full.ashtakavarga.sarvashtakavarga
const sum = values => values.reduce((a, b) => a + b, 0)
assert.equal(sum(Object.values(sav.binduBySign)), sav.total)
assert.equal(sum(Object.values(full.ashtakavarga.bhinnashtakavarga).map(b => b.binduBySign.Taurus)), 35)
assert.equal(full.yogas.count, full.yogas.list.length)
assert.equal(String(full.jaimini.charaKarakas.length), full.jaimini.charaKarakaScheme)
for (const name of ['Sun', 'Saturn']) {
  const g = full.shadBala.grahas[name]
  assert.equal(Number((g.totalRupas / g.requiredRupas).toFixed(3)), g.strengthRatio)
}
const moon = full.planets.find(p => p.planet === 'Moon')
const rahu = full.planets.find(p => p.planet === 'Rahu')
assert.equal((moon.longitude + rahu.longitude) / 2, full.bhriguBindu.longitude)

function lordsAt(instant) {
  let periods = full.dashas.vimshottari.periods
  const lords = []
  while (periods?.length) {
    const active = periods.filter(p => Date.parse(p.start) <= instant && instant < Date.parse(p.end))
    assert.equal(active.length, 1, 'Expected one active period per level')
    lords.push(active[0].lord)
    periods = active[0].sub
  }
  return lords
}
const boundary = Date.parse('2026-01-27T00:27:55.198Z')
assert.deepEqual(lordsAt(Date.parse('2026-01-01T00:00:00Z')), ['Sun', 'Jupiter', 'Mercury'])
assert.deepEqual(lordsAt(boundary - 1), ['Sun', 'Jupiter', 'Mercury'])
assert.deepEqual(lordsAt(boundary), ['Sun', 'Jupiter', 'Ketu'])

for (const check of match) {
  const { section, source } = check
  const file = section === 'divisionalCharts' ? 'D9' : section === 'dashas' ? 'vimshottari' : section
  assert.equal(source, base + file + '.json')
  assert.ok(check.question.endsWith('?') && /[\u0900-\u097F]/u.test(check.hi))
  verifyFields(check, full)
  if (live) {
    const response = await fetch(source, { redirect: 'error', signal: AbortSignal.timeout(30000) })
    assert.equal(response.status, 200, source)
    const data = await response.json()
    assert.equal(data.about.index, index)
    verifyFields(check, data)
  }
}

if (keys.length) {
  const { citation, license, credits } = full.about
  console.log(JSON.stringify({ example, ...match[0], citation, license, credits, checkedAgainst: live ? 'saved and live' : 'saved' }, null, 2))
} else {
  console.log('Verified 60 fields across 17 sections (' + (live ? 'saved and live' : 'saved') + ') and the Vimshottari boundary.')
}
