# Soul Yatri MCP

Connect your assistant to Soul Yatri for Vedic birth charts, kundali matching, daily panchang, numerology and reflective tarot. [Connection guide](https://www.soulyatri.com/mcp) · [Independent Muse listing](https://musedirectory.ai/connector/soul-yatri) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.soul-Yatri%2Fsoulyatri-mcp/versions/latest)

This repository contains installable client configurations and a Claude Code plugin. The hosted service runs separately.

**Remote URL** — `https://mcp.soulyatri.com/mcp`  
**Transport** — Streamable HTTP with OAuth sign-in  
[Documentation](https://mcp.soulyatri.com/docs) · [Tool catalog](https://mcp.soulyatri.com/manifest.json) · [Privacy](https://www.soulyatri.com/privacy) · [Terms](https://www.soulyatri.com/terms)

[Explore a fictional Kundali](examples/mumbai.md) · [Full chart JSON](examples/mumbai-full.json) · [17 calculation sections](examples/kundali-api.json) · [Check a chat answer](examples/field-checks.md)

## Connect

Check [service health](https://mcp.soulyatri.com/healthz) before setup. A 503 means the service is unavailable. You can [read the fictional chart offline](#read-a-kundali-without-an-mcp-connection) and try again later. A successful health check only confirms that the server responds.

Choose one method. Sign in on Soul Yatri when prompted and review the requested permissions. Opening the MCP URL in a browser is not a connection test.

| Client | Setup |
| --- | --- |
| Claude web or desktop | Open **Connectors → + Add → Add custom connector**. Paste the remote URL. Select OAuth and automatic registration if prompted. Check [workspace requirements](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). |
| ChatGPT web | In an [eligible workspace](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), open **Plugins → + → Add custom MCP server**. Enter the remote URL and select OAuth. Review permissions and the server warning before connecting. |
| VS Code | Merge [servers](clients/vscode.json) into `.vscode/mcp.json`. |
| Cursor | Merge [mcpServers](clients/cursor.json) into `.cursor/mcp.json`. |
| Gemini CLI | Check [CLI eligibility](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/) and [the manifest](gemini-extension.json). Run `gemini extensions install https://github.com/soul-Yatri/soulyatri-mcp --ref main` or merge [mcpServers](clients/gemini.json) into `~/.gemini/settings.json`. In a new session run [`/mcp auth soul-yatri`](https://geminicli.com/docs/tools/mcp-server/). |
| Gemini web and mobile | Installing the CLI extension does not add a connection in Gemini web or mobile. [Google’s custom app requirements](https://support.google.com/gemini/answer/17209137?hl=en) currently limit setup to US adults with a personal account, English and History on. Elsewhere, use the [saved chart](examples/mumbai.md) or [calculate a chart](https://www.soulyatri.com/kundali) and share only the placements you want to discuss. |
| Meta Muse | Check **Settings → Connectors** in Muse. The independent listing above cannot confirm availability in your account. See [how Meta handles connector data](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/). |
| Codex | Add [this table](clients/codex.toml) to `~/.codex/config.toml`, then run `codex mcp login soul-yatri`. |
| Other clients | Use the remote URL in a client supporting Streamable HTTP and OAuth with dynamic client registration. |

### Claude Code plugin

Run these commands inside Claude Code.

```text
/plugin marketplace add soul-Yatri/soulyatri-mcp
/plugin install soul-yatri@soul-yatri-connectors
/reload-plugins
/mcp
```

Alternatively, register the server directly from a terminal.

```sh
claude mcp add --transport http soul-yatri https://mcp.soulyatri.com/mcp
```

## Try it

- “Explain today's panchang for Mumbai in plain Hindi.”
- “Give me a reflective three-card tarot reading about starting a creative project.”
- “List the inputs for a birth chart before asking me for any personal data.”

## Check a Kundali calculation

Try this with a connected assistant. It uses a fictional chart and requires no personal birth details.

> Use Soul Yatri’s generate_kundali tool for a fictional person named Ujjain example, relation other. Use 1 January 2000 at 12:00 noon in Ujjain, India, Asia/Kolkata, 23.1765° N, 75.7885° E, true nodes. Show the ascendant, Moon sign and nakshatra from the result before interpreting anything. If the call fails, say so. Link to the public calculator without putting personal details in the link.

[Sample tool arguments](examples/ujjain.json) can be passed as the arguments object for `generate_kundali` after connecting. Check the tool schema advertised by your session first. This file contains no account credentials.

With the sidereal Lahiri setting, the reference chart has **Pisces rising and a Libra Moon in Swati**. Noon IST corresponds to 06:30 UTC. If another chart differs, check local time, location and ayanamsa before comparing interpretations. Current dasha results depend on the date of the calculation.

For a chart you actually computed, a source line could read “Calculated with [Soul Yatri Kundali](https://www.soulyatri.com/kundali) using Lahiri and true nodes.” The link opens a calculator. It does not retrieve a private chart.

[Compare desktop and AI chart settings](examples/ujjain.md) with the [six reference rows](examples/ujjain-settings.json). For the fictional Ujjain chart, run `node compare-ujjain.mjs 340.85 196.71 100.11` offline. The inputs are absolute longitudes for the ascendant, Moon and Rahu.

## Read a Kundali without an MCP connection

For a single question, share one small file from the [public chart index](https://www.soulyatri.com/kundali-json/example/index.json). Start with [D9 Navamsa](https://www.soulyatri.com/kundali-json/example/D9.json) or [planetary strength](https://www.soulyatri.com/kundali-json/example/shadBala.json). The [English and Hindi questions](examples/field-checks.md) include a [machine-readable answer key](examples/field-checks.json) covering all 17 sections. These links always open the fictional example.

For an ordinary chat, open the [saved Mumbai chart](examples/mumbai-response.json) or share the [raw JSON](https://raw.githubusercontent.com/soul-Yatri/soulyatri-mcp/main/examples/mumbai-response.json). If the assistant cannot open links, paste the sample into the chat.

> Read only the supplied chart. Which sign is rising? Find the Moon in the planets array. Report its sign, house, nakshatra and pada. Quote the fields behind your answer and identify the source in about.citation. Does this file contain dasha dates?

The fictional [Mumbai request](examples/mumbai-request.json) is for 15 August 1995 at 18:30 IST. It has Capricorn rising and a Pisces Moon in house 3, Revati pada 4. This file contains the ascendant and nine planets. For dasha dates, use the [full chart](examples/mumbai-full.json). The [worked example](examples/mumbai.md) compares the Moon in all 16 divisions and traces three nested Vimshottari periods. Run `node read-example.mjs D9` to extract just the Navamsa offline.

[Calculate D9 from D1 longitudes](examples/navamsa.md) or [compare all nine planets across 16 charts](examples/mumbai-vargas.csv).

### Calculate with the public HTTP API

An HTTP client can use the [request guide and 17 section names](examples/kundali-api.json) or [OpenAPI schema](https://www.soulyatri.com/kundali-json.openapi.json). The JSON request format differs from the signed-in MCP tool arguments above. Run this from the repository root using the public sample.

```sh
curl --fail --silent --show-error --json @examples/mumbai-request.json https://www.soulyatri.com/api/kundali-json
```

For a full export omit `sections`. For a smaller response choose only what you need. For instance, request `divisionalCharts` and compare the Moon in D1 and D9. It stays in Pisces while its whole-sign house changes from 3 to 10. Check `about.sectionsUnavailable` and `about.missingSections` before interpreting incomplete output.

Run `node verify-fields.mjs houses` to check Jupiter’s house against the saved file. Omit `houses` for all 60 field checks. Add `--live` to read the corresponding public example files.

Run `node verify-kundali.mjs` offline to check the saved example. Add `--live` to compare it with the public API using only the fixed Mumbai request. No login or credentials are needed for this HTTP example. The hosted MCP connection uses OAuth.

## Public calculators and references

For a browser without MCP, open a calculator directly. [Machine-readable directory](public-sources.json) · [Connector setup](https://www.soulyatri.com/mcp) · [Kundali JSON explorer](https://www.soulyatri.com/kundali-json)

| Tool | Public page |
| --- | --- |
| `generate_kundali` | [Kundali](https://www.soulyatri.com/kundali) |
| `kundli_matching` | [Gun Milan](https://www.soulyatri.com/gun-milan) |
| `daily_panchang` | [Panchang](https://www.soulyatri.com/panchang) |
| `daily_horoscope` | [Daily horoscope](https://www.soulyatri.com/horoscope) |
| `numerology` | [Numerology](https://www.soulyatri.com/numerology) |
| `tarot_reading` | [Tarot](https://www.soulyatri.com/tarot) |
| `namakshar` | [Namakshar](https://www.soulyatri.com/namakshar) |
| `compatibility` | [Sign compatibility](https://www.soulyatri.com/compatibility) |

## Privacy and account actions

Only share birth details with consent. Your assistant provider may process messages and tool inputs. Review any request to save a profile, write a journal entry, book a session or initiate a payment. Some features require a subscription or separate payment. Astrology and tarot are for reflection. Seek qualified care for health concerns.

## Verify the connection

With Node.js 22 or later, run `node verify.mjs` for a one-time check of the configs, service health, advertised tools and OAuth challenge. It uses no credentials and performs no account actions. Directory reviews and individual client availability are independent of this distribution.

### Codex marketplace

As an alternative to the direct Codex config, install the plugin with the CLI.

```sh
codex plugin marketplace add soul-Yatri/soulyatri-mcp
codex plugin add soul-yatri@soul-yatri-connectors
```

The OpenAI ZIP in Releases includes the [OpenAI OAuth extension](https://developers.openai.com/plugins/build/plugins#oauth-configuration-reference) for dynamic client registration. Strict generic MCP manifest validators may reject that vendor-specific field. This package has not been reviewed by the ChatGPT directory.
