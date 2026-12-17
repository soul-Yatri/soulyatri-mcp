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
  console.log('Live API matched all nine planet records and the ascendant. Verified the 17 section names.')
}
