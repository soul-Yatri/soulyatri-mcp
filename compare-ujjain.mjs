// Compare three absolute longitudes for the fictional Ujjain chart. No network or user files.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const sample = JSON.parse(readFileSync(new URL('./examples/ujjain-settings.json', import.meta.url), 'utf8'))
export const points = ['Ascendant', 'Moon', 'Rahu']

export function compare(values) {
  if (values.length !== points.length || values.some(v => !Number.isFinite(v) || v < 0 || v >= 360)) {
    throw new RangeError('Use three decimal longitudes in [0, 360).')
  }
  const results = sample.rows.map(row => {
    const errors = points.map((key, i) => {
      const difference = Math.abs(values[i] - row.degrees[key])
      return Math.min(difference, 360 - difference)
    })
    return { id: row.id, maxDifferenceDegrees: Math.max(...errors) }
  }).sort((a, b) => a.maxDifferenceDegrees - b.maxDifferenceDegrees)
  // 0.01 degree allows rounding to two decimals. It is not an accuracy guarantee.
  const matches = results.filter(entry => entry.maxDifferenceDegrees <= 0.01 + 1e-12)
  return {
    source: sample.source, comparison: 'Fictional Ujjain chart only',
    toleranceDegrees: 0.01, match: matches.length === 1 ? matches[0].id : null,
    results,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  try {
    const values = args.map(value => /^\d+(\.\d+)?$/.test(value) ? Number(value) : NaN)
    console.log(JSON.stringify(compare(values), null, 2))
  } catch (error) {
    if (!(error instanceof RangeError)) throw error
    console.error('Usage: node compare-ujjain.mjs 340.85 196.71 100.11 (Ascendant, Moon, Rahu)')
    process.exitCode = 1
  }
}
