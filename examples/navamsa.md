# How to calculate Navamsa from a Kundali

Each Navamsa spans 3°20′. To find a planet’s D9 sign, use its **full sidereal longitude** measured from 0° Aries. Multiply the longitude in decimal degrees by 3, divide by 10 and round down. Divide that integer by 12 and use the remainder as a sign index, with Aries at 0 and Pisces at 11.

## Which planets keep their sign in D9?

In this fictional Soul Yatri Jyotish chart, the Moon stays in Pisces and Mercury stays in Leo. Both change houses because the ascendant moves from Capricorn in D1 to Gemini in D9.

| Planet | D1 longitude | D1 sign | D1 house | D9 sign | D9 house |
| --- | ---: | --- | ---: | --- | ---: |
| Sun | 118.440082° | Cancer | 7 | Pisces | 10 |
| Moon | 359.172535° | Pisces | 3 | Pisces | 10 |
| Mars | 171.531077° | Virgo | 9 | Cancer | 2 |
| Mercury | 135.823494° | Leo | 8 | Leo | 3 |
| Jupiter | 221.983218° | Scorpio | 11 | Libra | 5 |
| Venus | 116.937078° | Cancer | 7 | Pisces | 10 |
| Saturn | 329.680024° | Aquarius | 2 | Gemini | 1 |
| Rahu | 184.973137° | Libra | 10 | Scorpio | 6 |
| Ketu | 4.973137° | Aries | 4 | Taurus | 12 |

## Check Mercury by hand

Mercury is at 135.823494°. Multiplying by 3 and dividing by 10 gives 40.7470482. The integer part is 40. Subtract three groups of 12 to get 4, which is Leo. Counting Gemini as house 1 places Leo in house 3.

Using only Mercury’s 15°49′25″ within Leo would lose the starting sign. For places close to a division boundary, retain the original precision. At exactly 10° Aries the fourth division begins, so the D9 sign is Cancer. A position just below 10° Aries falls in Gemini.

## Compare another program

Use 15 August 1995 at 18:30 IST in Mumbai (19.07283° N, 72.88261° E), Lahiri ayanamsa, true nodes and whole-sign houses. Compare the D1 longitudes first, then the D9 signs, then the houses. If signs agree but houses differ, compare the D9 ascendant and the house convention.

[Download 144 placements as CSV](https://raw.githubusercontent.com/soul-Yatri/soulyatri-mcp/main/examples/mumbai-vargas.csv) or [browse the table](mumbai-vargas.csv). Filter by division and planet. The degree column gives the position within the divisional sign. The longitude column above comes from the original D1 chart.

**Source** [Soul Yatri Jyotish, fictional Mumbai Kundali](mumbai-full.json), fields `planets[].longitude` and `divisionalCharts`. [See the chart settings and dasha dates](mumbai.md). Run `node verify-vargas.mjs` with Node.js 22 or later to reproduce the sign check offline. The check covers this example and makes no predictions.
