import { readFileSync } from 'node:fs'

// Reads the shipped fictional chart only. No requests, arbitrary paths or personal inputs.
const load = file => JSON.parse(readFileSync(new URL('./examples/' + file, import.meta.url), 'utf8'))
const chart = load('mumbai-full.json')
const guide = load('kundali-api.json')
const [key, ...extra] = process.argv.slice(2)
const sections = Object.keys(guide.sections)
const divisions = Object.keys(chart.divisionalCharts)
const systems = Object.keys(chart.dashas)
const result = { example: 'Fictional Mumbai Kundali', citation: chart.about.citation,
  source: guide.fullExample, birthDetails: chart.birthDetails, conventions: chart.about.conventions,
  license: chart.about.license, credits: chart.about.credits }

if (extra.length || (key && ![...sections, ...divisions, ...systems].includes(key))) {
  console.error('Choose one entry from the index. Run node read-example.mjs to list the keys.')
  process.exitCode = 1
} else {
  result.evidence = key ? new URL(key + '.json', guide.sampleIndex).href : guide.sampleIndex
  if (!key) Object.assign(result, { sections: guide.sections, divisions, systems, unavailable: chart.about.sectionsUnavailable })
  else if (divisions.includes(key)) result.divisionalCharts = { [key]: chart.divisionalCharts[key] }
  else if (systems.includes(key)) result.dashas = { [key]: chart.dashas[key] }
  else result[key] = chart[key]
  console.log(JSON.stringify(result, null, 2))
}
