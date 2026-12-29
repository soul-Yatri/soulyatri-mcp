# Check a Kundali answer in an ordinary chat

Is Jupiter in house 10 or 11? In this fictional Mumbai chart, **both numbers are correct**. The [house tables](https://www.soulyatri.com/kundali-json/example/houses.json) put Jupiter in house 11 in the Rashi chart and house 10 in both Sripati and Placidus Bhava Chalit. Its sign stays Scorpio. A useful answer names the house method.

The [Soul Yatri Jyotish calculator](https://www.soulyatri.com/kundali-json) produced this sample for **15 August 1995, 18:30 IST** in Mumbai, India, with Lahiri ayanamsa and true nodes. The links below open individual calculations. They work without an account, a connector or a new birth record.

## Try one question

[Open the houses file](https://www.soulyatri.com/kundali-json/example/houses.json). Share the link or paste the file if the chat cannot open it. Try this before sharing the answer key.

> Find Jupiter under houses.bhavaChalit for both methods. What do rasiBhava and chalitBhava say? Give the sign, name each method and link the source. If a field is missing, say which one.

> भाव चलित की दोनों तालिकाओं में बृहस्पति खोजें। राशि कुंडली और भाव चलित में भाव संख्या क्या है? राशि, पद्धति और स्रोत भी लिखें। कोई जानकारी नहीं मिले तो साफ़ बताएँ।

A short citation for this result is “Fictional Mumbai chart, [Soul Yatri Jyotish, house tables](https://www.soulyatri.com/kundali-json/example/houses.json), Jupiter, Sripati and Placidus.” Cite the file used. A chat that reads a saved chart has looked up a result. It has no evidence that it computed a new chart.

## Pick a section

| Question | Field or result to check | Sample JSON |
| --- | --- | --- |
| How far into Capricorn is the ascendant? | 19°02′08″ in the sign, 289°02′08″ from the start of Aries | [Lagna](https://www.soulyatri.com/kundali-json/example/ascendant.json) |
| Which pada is the Moon in? | Revati, pada 4, Pisces | [Planets](https://www.soulyatri.com/kundali-json/example/planets.json) |
| Which house contains Jupiter? | Rashi 11, Sripati 10, Placidus 10 | [Houses](https://www.soulyatri.com/kundali-json/example/houses.json) |
| What was the tithi at birth? | Krishna Shashthi on a Tuesday | [Panchang](https://www.soulyatri.com/kundali-json/example/panchanga.json) |
| Why is the Moon in house 10 in D9? | Count from Gemini, the Navamsa ascendant, through Pisces | [D9](https://www.soulyatri.com/kundali-json/example/D9.json) |
| How many bindus are in Taurus? | 35 of the 337 Sarvashtakavarga bindus | [Ashtakavarga](https://www.soulyatri.com/kundali-json/example/ashtakavarga.json) |
| How do the Sun and Saturn compare? | The Sun has more Rupas. Saturn has the higher ratio to its threshold. | [Shadbala](https://www.soulyatri.com/kundali-json/example/shadBala.json) |
| What are the Vimshopaka scores? | Saturn 14.6, Sun 10.3 | [Vimshopaka Bala](https://www.soulyatri.com/kundali-json/example/vimshopakaBala.json) |
| Who rules cusp 1? | Star lord Moon, sub-lord Mercury, Placidus cusps, Lahiri ayanamsa | [KP](https://www.soulyatri.com/kundali-json/example/kp.json) |
| Which planets appear in the first listed yoga? | Venus and Mercury in the engine’s Adhi Yoga entry | [Yogas](https://www.soulyatri.com/kundali-json/example/yogas.json) |
| Which periods cover 1 January 2026 at 00:00 UTC? | Sun, Jupiter, Mercury | [Vimshottari](https://www.soulyatri.com/kundali-json/example/vimshottari.json) |
| What are the Arudha and Upapada signs? | Arudha Lagna in Pisces, Upapada Lagna in Libra | [Special lagnas](https://www.soulyatri.com/kundali-json/example/specialLagnas.json) |
| Who is Atmakaraka? | Saturn under the eight-karaka scheme | [Jaimini](https://www.soulyatri.com/kundali-json/example/jaimini.json) |
| Where is Gulika? | 26°35′35″ in Libra | [Upagrahas](https://www.soulyatri.com/kundali-json/example/upagrahas.json) |
| Where is the Moon–Rahu midpoint? | Bhrigu Bindu at 2°04′22″ in Capricorn | [Bhrigu Bindu](https://www.soulyatri.com/kundali-json/example/bhriguBindu.json) |
| Which states are recorded for the Sun? | Baladi BALA and Jagradi SWAPNA | [Avasthas](https://www.soulyatri.com/kundali-json/example/avasthas.json) |
| Which solar return does this file cover? | 15 August 2026 at 11:32:06.892 UTC | [Varshaphala](https://www.soulyatri.com/kundali-json/example/varshaphala.json) |

## Three checks you can do by hand

**Strength.** The Sun has 6.553 Rupas and the listed threshold is 6.5. The ratio is about 1.008. Saturn has 5.818 Rupas against a threshold of 5, giving 1.164. Ask which column someone compared before treating the two answers as a disagreement.

**Taurus bindus.** Read Taurus in the seven individual Bhinnashtakavarga rows, from the Sun through Saturn. The sum is 5 + 6 + 4 + 5 + 5 + 6 + 4 = 35. Adding the twelve signs in the aggregate row gives 337.

**Period boundaries.** In Vimshottari, treat the start as included and the end as excluded. At 00:27:55.197 UTC on 27 January 2026, the three lords are Sun, Jupiter and Mercury. One millisecond later the third lord changes to Ketu. Using the calendar date alone loses that distinction.

## Check all 17 questions

The [answer key in English and Hindi](field-checks.json) pairs questions with source URLs and 60 values. Each key under `expected` is a JSON Pointer into that source. For instance, `/planets/1/planet` is Moon. The first array element is numbered zero. When working with a different chart, find the planet by name before reading its fields.

From the repository root with Node.js 22 or later, run the following commands.

```sh
node verify-fields.mjs shadBala
node verify-fields.mjs
node verify-fields.mjs --live
```

Both the [web copy](https://www.soulyatri.com/kundali-json/example/field-checks.json) and the GitHub copy include `citation`, `license` and `credits`. When you quote a value, link to its `source` so a reader can check the exact field. Keep the calculator credit and the relevant upstream credits with a shared copy. For example, [Soul Yatri Jyotish](https://www.soulyatri.com/kundali-json) shows the two positions of Jupiter in its [Mumbai house table](https://www.soulyatri.com/kundali-json/example/houses.json).

The first two commands use the saved [fictional chart](mumbai-full.json). The third checks the same fields in the public files. These checks verify extraction from this example. They cannot establish predictive accuracy.

For a personal reading, use the [Kundali calculator](https://www.soulyatri.com/kundali-json#chart-input) with permission. Check the place, time zone and ayanamsa, then copy only the placements you need. A full export can contain identifying details. Keep birth data out of public links, issues and screenshots.

[File index for all 39 excerpts](https://www.soulyatri.com/kundali-json/example/index.json) · [16 divisional charts](mumbai.md) · [Compare six settings](ujjain.md) · [Connection guide](../README.md)
