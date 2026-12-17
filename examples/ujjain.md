# Why do two Kundali calculations disagree?

Use this fictional Ujjain chart to compare Soul Yatri Jyotish desktop software with an AI assistant or another Vedic astrology calculator. The three positions below help separate a time difference from an ayanamsa or lunar node setting.

## Reproduce the chart

Use 1 January 2000 at noon in Ujjain, India, 23.1765° N and 75.7885° E. Choose Asia/Kolkata (UTC+05:30), Lahiri sidereal and true nodes. The same instant in UTC is 06:30. Use the [Windows app on Microsoft Store](https://apps.microsoft.com/detail/9PDJSD7JS4XW) or compare the [MCP tool arguments](ujjain.json) with your client's schema. The desktop app and hosted connector are separate.

Read **absolute longitudes from 0° Aries**. If a chart shows positions within signs, add 30° for each preceding sign. For the Moon at 16°42′42″ Libra, add 180° to 16 + 42/60 + 42/3600. The result rounds to 196.71°.

## Compare the results

| Setting ID | Ascendant | Moon | Rahu | What changed from the reference |
| --- | ---: | ---: | ---: | --- |
| reference | 340.8546° | 196.7117° | 100.1119° | Noon IST, Lahiri, true node |
| five-minutes | 342.5281° | 196.7536° | 100.1117° | 12:05 IST instead of noon |
| utc | 72.4491° | 199.4706° | 100.0997° | Noon entered as UTC instead of IST |
| tropical | 4.7078° | 220.5649° | 123.9651° | Tropical zodiac |
| raman | 342.3009° | 198.1580° | 101.5582° | Raman ayanamsa |
| mean | 340.8546° | 196.7117° | 101.1996° | Mean lunar node |

The reference has Pisces rising and a Libra Moon in Swati, pada 4. In the mean-node row the ascendant and Moon are unchanged, but Rahu moves by about 1.09°. Moving the clock forward five minutes changes the ascendant by about 1.67°. These differences belong to this example only.

## Check three values offline

With Node.js 22 or later, run the command from the repository root. Supply the ascendant, Moon and Rahu in that order.

```sh
node compare-ujjain.mjs 340.85 196.71 100.11
node compare-ujjain.mjs 340.85 196.71 101.20
```

The first result matches `reference`. The second matches `mean`. A match requires all three angles to be within 0.01° of one row. This allows two-decimal rounding. A null result means there is no unique match. Check coordinates and units before trying to explain the difference. Several settings can vary together, so even a close match cannot establish the cause.

## Use the reference in a chat

> Compare the three longitudes I give for the fictional Ujjain chart against the linked table. Show the largest angular difference for each row. If no row matches within 0.01° for all three positions, say so. Cite the row and file used.

[Source data from Soul Yatri Jyotish](ujjain-settings.json) · [Verification code](../verify-ujjain.mjs)

The six rows use Swiss Ephemeris 2.10.03 with Moshier calculations, geocentric positions and the Gregorian calendar. Values are rounded to eight decimal places for comparison. Run `node verify-ujjain.mjs` to check the table and input conversions. These are calculation references, not measurements of predictive accuracy.
