// Run with Node.js 22+. Only the fixed, public Mumbai example is sent.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = name => JSON.parse(readFileSync(new URL('./examples/' + name + '.json', import.meta.url), 'utf8'))
const guide = read('kundali-api')
const sample = read('mumbai-request')
const saved = read('mumbai-response')
const endpoint = 'https://www.soulyatri.com/api/kundali-json'

assert.deepEqual(sample, {
  date: '1995-08-15', time: '18:30:00', place: 'Mumbai, India',
  latitude: 19.07283, longitude: 72.88261, timezone: 'Asia/Kolkata',
  sections: ['ascendant', 'planets']
})
assert.deepEqual(guide.example, sample)
assert.equal(guide.url, endpoint)
assert.equal(guide.method, 'POST')
assert.equal(guide.contentType, 'application/json')

function check(chart) {
  assert.deepEqual(Object.keys(chart).sort(), ['about', 'ascendant', 'planets'])
  assert.deepEqual(chart.about.missingSections, [])
  assert.deepEqual(chart.about.requestedSections, sample.sections)
  assert.equal(chart.about.location.timezone, sample.timezone)
  assert.equal(chart.about.citation.url, 'https://www.soulyatri.com/kundali-json')
  assert.equal(chart.about.citation.title, 'Soul Yatri Jyotish')
  assert.match(chart.about.conventions.zodiac, /LAHIRI/)
  assert.equal(chart.ascendant.sign, 'Capricorn')
  assert.equal(chart.planets.length, 9)
  const moon = chart.planets.find(p => p.planet === 'Moon')
  assert.deepEqual([moon.sign, moon.nakshatra, moon.pada, moon.house], ['Pisces', 'Revati', 4, 3])
}
check(saved)
console.log('Saved example verified: Capricorn rising, Moon in Pisces, Revati pada 4, house 3.')

const full = read('mumbai-full')
const worked = readFileSync(new URL('./examples/mumbai.md', import.meta.url), 'utf8')
assert.deepEqual(full.planets, saved.planets)
assert.deepEqual(full.ascendant, saved.ascendant)
assert.deepEqual(full.about.citation, saved.about.citation)
assert.deepEqual(Object.keys(full).sort(), ['about', 'birthDetails', ...Object.keys(guide.sections)].sort())
assert.equal(Object.keys(guide.sections).length, 17)
for (const [field, value] of Object.entries(sample)) {
  if (field !== 'sections') assert.equal(full.birthDetails[field], value)
}
assert.equal(full.birthDetails.raw.nodeKind, 'TRUE_NODE')
assert.equal(full.birthDetails.ayanamsa, 'LAHIRI')
assert.equal(Object.keys(full.divisionalCharts).length, 16)
assert.equal(Object.keys(full.dashas).length, 6)
const zodiac = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
for (const [code, division] of Object.entries(full.divisionalCharts)) {
  const offset = zodiac.indexOf(division.ascendant)
  assert.ok(offset >= 0)
  assert.equal(division.planets.length, 9)
  for (const p of division.planets) {
    const sign = zodiac.indexOf(p.sign)
    assert.ok(sign >= 0)
    assert.equal(p.houseFromVargaLagna, (sign - offset + 12) % 12 + 1)
  }
  const moon = division.planets.find(p => p.planet === 'Moon')
  assert.ok(worked.includes(`| ${code} | ${division.ascendant} | ${moon.sign} | ${moon.degree} | ${moon.houseFromVargaLagna} |`))
}
const when = Date.parse('2026-12-17T00:00:00Z')
let periods = full.dashas.vimshottari.periods
for (const lord of ['Sun', 'Saturn', 'Venus']) {
  const matches = periods.filter(p => Date.parse(p.start) <= when && when < Date.parse(p.end))
  assert.equal(matches.length, 1)
  const match = matches[0]
  assert.equal(match.lord, lord)
  assert.ok(worked.includes(`| ${lord} | ${match.start} | ${match.end} |`))
  periods = match.sub
}
console.log('Verified 17 sections, 16 charts, 144 whole-sign house counts and three dated Vimshottari levels.')

if (process.argv.includes('--live')) {
  const request = async options => {
    const response = await fetch(endpoint, { ...options, redirect: 'error', signal: AbortSignal.timeout(45000) })
    assert.equal(response.status, 200)
    return response.json()
  }
  const discovery = await request({})
  assert.deepEqual([...discovery.sections].sort(), Object.keys(guide.sections).sort())
  assert.equal(discovery.openapi, guide.schema)
  assert.equal(discovery.documentation, guide.source)
  const result = await request({
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sample)
  })
  check(result)
  assert.deepEqual(result.ascendant, saved.ascendant)
  assert.deepEqual(result.planets, saved.planets)
  // The annual return changes with the reference year. All other sections
  // should agree even after the year in the archived example has passed.
  const sections = Object.keys(guide.sections)
  const calculated = await request({
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...sample, sections }),
  })
  assert.deepEqual(calculated.about.missingSections, [])
  assert.deepEqual(calculated.about.citation, result.about.citation)
  let checked = 0
  for (const key of sections) {
    assert.ok(calculated[key] != null, 'Missing section: ' + key)
    if (key === 'varshaphala' && calculated[key].year !== full[key].year) {
      assert.ok(Number.isInteger(calculated[key].year) && calculated[key].year > full[key].year)
      console.log('Annual chart has advanced beyond the saved example. Skipping that comparison.')
      continue
    }
    assert.deepEqual(calculated[key], full[key], 'The live and saved charts differ in ' + key)
    checked++
  }
  console.log('Live API matched the compact chart and ' + checked + ' full chart sections.')
}
