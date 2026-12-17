import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const file = name => new URL('./examples/' + name, import.meta.url)
const chart = JSON.parse(readFileSync(file('mumbai-full.json'), 'utf8'))
const signs = 'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ')
// Compare the longitude rule with independent movable, fixed and dual sign starts.
// Work in arcseconds to avoid rounding a repeating decimal at a boundary.
const navamsa = arcseconds => signs[Math.floor(arcseconds / 12000) % 12]
for (let sign = 0; sign < 12; sign++) {
  const start = sign + [0, 8, 4][sign % 3]
  for (let part = 0; part < 9; part++) {
    const edge = (sign * 9 + part) * 12000
    for (const position of [edge, edge + 11999]) {
      assert.equal(navamsa(position), signs[(start + part) % 12])
    }
  }
}
const { D1, D9 } = chart.divisionalCharts
const rows = ['division,ascendant,planet,sign,degree_in_sign_dms,whole_sign_house']
const guide = readFileSync(file('navamsa.md'), 'utf8')
assert.equal(Object.keys(chart.divisionalCharts).length, 16)
for (const [code, division] of Object.entries(chart.divisionalCharts)) {
  assert.match(code, /^D\d+$/)
  assert.ok(signs.includes(division.ascendant))
  assert.equal(division.planets.length, 9)
  const seen = new Set()
  for (const p of division.planets) {
    assert.match(p.planet, /^[A-Za-z]+$/)
    assert.ok(!seen.has(p.planet))
    seen.add(p.planet)
    assert.ok(signs.includes(p.sign))
    assert.match(p.degree, /^(?:[12]?\d)°[0-5]\d'[0-5]\d"$/)
    assert.equal(p.houseFromVargaLagna, (signs.indexOf(p.sign) - signs.indexOf(division.ascendant) + 12) % 12 + 1)
    rows.push([code, division.ascendant, p.planet, p.sign, '"' + p.degree.replaceAll('"','""') + '"', p.houseFromVargaLagna].join(','))
  }
  assert.deepEqual(seen, new Set(chart.planets.map(p => p.planet)))
}
for (const p of chart.planets) {
  const a = D1.planets.find(v => v.planet === p.planet)
  const b = D9.planets.find(v => v.planet === p.planet)
  assert.deepEqual([a.sign, a.houseFromVargaLagna], [p.sign, p.house])
  assert.equal(navamsa(p.longitude * 3600), b.sign)
  assert.ok(guide.includes(['',p.planet,p.longitude.toFixed(6) + '°',a.sign,a.houseFromVargaLagna,b.sign,b.houseFromVargaLagna,''].join(' | ').trim()))
}
const csv = rows.join('\n') + '\n'
const out = file('mumbai-vargas.csv')
if (process.argv.includes('--write')) writeFileSync(out, csv)
assert.equal(readFileSync(out, 'utf8').replaceAll('\r\n','\n'), csv)
console.log('Verified 108 D9 intervals, nine D9 signs from D1 longitudes and 144 CSV placements against the saved chart.')
