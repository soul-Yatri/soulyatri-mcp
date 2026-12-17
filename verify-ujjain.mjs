import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { compare, points } from './compare-ujjain.mjs'

const read = file => readFileSync(new URL('./examples/' + file, import.meta.url), 'utf8')
const example = JSON.parse(read('ujjain.json'))
const sample = JSON.parse(read('ujjain-settings.json'))
const guide = read('ujjain.md')
assert.equal(sample.date, example.dateOfBirth)
assert.equal(sample.lat, example.geoLat)
assert.equal(sample.lon, example.geoLng)
assert.equal(sample.rows[0].inputTime, example.timeOfBirth)
assert.equal(sample.rows[0].node, 'True')
assert.equal(sample.rows[0].zodiac, 'Lahiri')
assert.deepEqual(sample.rows.map(r => r.id), ['reference', 'five-minutes', 'utc', 'tropical', 'raman', 'mean'])
for (const row of sample.rows) {
  const utc = Date.parse(sample.date + 'T' + row.inputTime + ':00Z') - row.offsetMinutes * 60000
  assert.equal(new Date(utc).toISOString().slice(11, 16), row.utc)
  const original = points.map(name => row.degrees[name])
  assert.equal(compare(original).match, row.id)
  assert.equal(compare(original.map(x => Number(x.toFixed(2)))).match, row.id)
  assert.ok(guide.includes('| ' + row.id + ' | ' + original.map(x => x.toFixed(4) + '°').join(' | ') + ' |'))
}
assert.equal(compare([340.85, 196.71, 101.20]).match, 'mean')
assert.equal(compare([340.85, 196.71, 101.55]).match, null)
assert.equal(compare([0, 0, 0]).match, null)
for (const bad of [[], [0, 0], [-1, 0, 0], [0, 0, 360], [1, 2, NaN], [0, 1, 2, 3]]) {
  assert.throws(() => compare(bad), RangeError)
}
console.log('Verified 6 Ujjain configurations, rounded inputs, UTC conversions, guide rows and unmatched results.')
