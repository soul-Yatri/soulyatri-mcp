# How to check a Kundali with Soul Yatri Jyotish

This fictional Mumbai chart uses 15 August 1995 at 18:30 IST (13:00 UTC), latitude 19.07283°, longitude 72.88261°, Lahiri ayanamsa and true lunar nodes. The [short chart](mumbai-response.json) contains the ascendant and nine planets. The [full chart](mumbai-full.json) includes 17 calculation sections. You can read either file without signing in.

## Why is the Moon in house 3 in D1 and house 10 in D9?

The Moon stays in Pisces in both charts. The ascendant changes from Capricorn to Gemini. Count the rising sign as house 1. In D1, Capricorn, Aquarius and Pisces give three signs. In D9, count from Gemini through Pisces to get ten. The field to check is `houseFromVargaLagna` in the Moon record for each division. These are whole-sign counts.

| Chart | Ascendant | Moon sign | Moon within sign | Moon house |
| --- | --- | --- | --- | ---: |
| D1 | Capricorn | Pisces | 29°10'21" | 3 |
| D2 | Leo | Leo | 28°20'42" | 1 |
| D3 | Taurus | Scorpio | 27°31'03" | 7 |
| D4 | Cancer | Sagittarius | 26°41'25" | 6 |
| D7 | Scorpio | Pisces | 24°12'28" | 5 |
| D9 | Gemini | Pisces | 22°33'10" | 10 |
| D10 | Pisces | Leo | 21°43'31" | 6 |
| D12 | Leo | Aquarius | 20°04'14" | 7 |
| D16 | Aquarius | Pisces | 16°45'38" | 2 |
| D20 | Aries | Pisces | 13°27'03" | 12 |
| D24 | Libra | Gemini | 10°08'27" | 9 |
| D27 | Sagittarius | Pisces | 7°39'30" | 4 |
| D30 | Pisces | Scorpio | 25°02'07" | 9 |
| D40 | Scorpio | Sagittarius | 26°54'05" | 2 |
| D45 | Leo | Cancer | 22°45'51" | 12 |
| D60 | Pisces | Capricorn | 10°21'08" | 11 |

In both D1 and D9, find the entry where `planet` equals `Moon`. The D1 Moon is in Revati, pada 4. The Nakshatra and pada come from the birth longitude in `planets`.

## Why can two dasha systems start with different planets?

In this chart, `dashas.vimshottari.birthLord` is Mercury and `dashas.ashtottari.birthLord` is Rahu. These are results from different systems. Name the system with each date and check its own time intervals. The Moon’s nakshatra lord alone cannot verify both.

The [full chart](mumbai-full.json) is the 26 December 2026 export. It replaces an older export that listed Venus for the Ashtottari starting period. The chart’s annual return stays fixed to 2026. To compare with a fresh calculation using only the fictional inputs, run `node verify-kundali.mjs --live` from the repository root.

## Which Vimshottari periods contain 17 December 2026 at 00:00 UTC?

Read `dashas.vimshottari.periods` in the full export. Select the period whose start is at or before the comparison instant and whose end is after it. Repeat inside its `sub` array for each level.

| Level | Lord | Start (UTC) | End (UTC) |
| --- | --- | --- | --- |
| Mahadasha | Sun | 2023-09-04T15:17:07.198Z | 2029-09-04T03:17:07.198Z |
| Antardasha | Saturn | 2026-07-11T14:23:07.198Z | 2027-06-23T14:05:07.198Z |
| Pratyantardasha | Venus | 2026-11-12T22:28:40.198Z | 2027-01-09T18:25:40.198Z |

The readable file includes three Vimshottari levels. A requested event window or a personal prediction cannot be inferred from these dates alone.

[Calculate D9 from D1 longitudes](navamsa.md) or [compare all nine planets across 16 charts](mumbai-vargas.csv).

## Inspect the source offline

With Node.js 22 or later, run these commands from the repository root. Each prints JSON for this example. The first lists all section, chart and dasha keys.

```sh
node read-example.mjs
node read-example.mjs D9
node read-example.mjs vimshottari
node read-example.mjs shadBala
node verify-kundali.mjs
```

For a text-only chat, paste the relevant output and ask which fields support the answer. Use fictional data in public conversations.

Calculated by [Soul Yatri Jyotish](https://www.soulyatri.com/kundali-json). [Raw chart](https://raw.githubusercontent.com/soul-Yatri/soulyatri-mcp/main/examples/mumbai-full.json) · [Calculation inputs](mumbai-request.json) · [Section guide](kundali-api.json). The full file retains its source credits, conventions and usage terms in `about`.
