import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = file => JSON.parse(readFileSync(file,'utf8'))
const spec = read('server.json')
const url = 'https://mcp.soulyatri.com/mcp'
assert.equal(spec.remotes[0].url,url)
assert.equal(read('clients/vscode.json').servers['soul-yatri'].url,url)
assert.equal(read('clients/cursor.json').mcpServers['soul-yatri'].url,url)
assert.equal(read('clients/gemini.json').mcpServers['soul-yatri'].httpUrl,url)
assert.ok(readFileSync('clients/codex.toml','utf8').includes('url = "'+url+'"'))
assert.deepEqual(read('gemini-extension.json').mcpServers,read('clients/gemini.json').mcpServers)
assert.equal(read('gemini-extension.json').name,'soul-yatri')
const plugin = read('.claude-plugin/marketplace.json').plugins[0]
assert.equal(read(plugin.source+'/.claude-plugin/plugin.json').name,plugin.name)
assert.equal(read(plugin.source+'/.mcp.json')[plugin.name].url,url)
const request = (path,options) => fetch(new URL(path,url),{signal:AbortSignal.timeout(90000),redirect:'error',...options})
const json = async path => {
  const r = await request(path)
  assert.equal(r.status,200,path)
  return r.json()
}
const health = await json('/healthz')
assert.equal(health.status,'ok')
assert.equal(health.requireAuth,true)
const manifest = await json('/manifest.json')
assert.equal(manifest.mcp.endpoint,url)
const names = new Set(manifest.tools.map(t=>t.name))
assert.equal(names.size,manifest.tools.length)
for(const name of ['generate_kundali','kundli_matching','daily_panchang','numerology','tarot_reading']) assert.ok(names.has(name),name)
const origin = new URL(url).origin
const metadata = await json('/.well-known/oauth-protected-resource')
assert.ok(metadata.authorization_servers.includes(origin))
const auth = await json('/.well-known/oauth-authorization-server')
assert.equal(auth.issuer,origin)
assert.ok(auth.code_challenge_methods_supported.includes('S256'))
for(const key of ['token_endpoint','authorization_endpoint','registration_endpoint']) assert.equal(new URL(auth[key]).origin,origin)
const r = await request('/mcp',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'connector-check',version:'1'}}})})
assert.equal(r.status,401)
assert.ok(r.headers.get('www-authenticate')?.includes('resource_metadata="'+origin+'/.well-known/oauth-protected-resource"'))
assert.equal((await r.json()).id,1)
console.log('Client configs, discovery and OAuth challenge passed. Advertised tools:',names.size)
const listing = read('.agents/plugins/marketplace.json').plugins[0]
const folder = listing.source.path
assert.equal(read(folder+'/plugin.json').name,listing.name)
const remote = read(folder+'/mcp.json').mcpServers[listing.name]
assert.equal(remote.url,url)
assert.equal(remote.type,'streamable-http')
assert.deepEqual(remote.extensions['com.openai'].auth,{
  type:'oauth',client:{mode:'dcr'},authorizationUrl:auth.authorization_endpoint,
  tokenUrl:auth.token_endpoint,registrationUrl:auth.registration_endpoint
})
console.log('OpenAI OAuth settings match the live discovery document.')
const openai = read(folder+'/plugin.json').extensions['com.openai']
assert.ok(openai.interface.shortDescription.length<=30)
for(const key of ['websiteURL','supportURL','privacyPolicyURL','termsOfServiceURL']){
  const link = new URL(openai.interface[key])
  assert.equal(link.protocol,'https:')
  assert.ok(['mcp.soulyatri.com','www.soulyatri.com'].includes(link.hostname))
}
assert.equal(openai.review.test_cases.positive.length,5)
for(const entry of openai.review.test_cases.positive) assert.ok(names.has(entry.tools_triggered))
assert.ok(openai.review.test_cases.negative.length>=3)

const sources = read('public-sources.json')
const readme = readFileSync('README.md', 'utf8')
assert.equal(Object.keys(sources).length, 8)
for (const [name, link] of Object.entries(sources)) {
  assert.ok(names.has(name), name)
  assert.match(link, /^https:\/\/www\.soulyatri\.com\/[a-z-]+$/)
  assert.ok(readme.includes('](' + link + ')'), name)
}
const sample = read('examples/ujjain.json')
assert.equal(sample.timezone, 'Asia/Kolkata')
assert.equal(sample.nodeKind, 'TRUE_NODE')
assert.equal(new Date(sample.dateOfBirth + 'T' + sample.timeOfBirth + ':00+05:30').toISOString(), '2000-01-01T06:30:00.000Z')
assert.deepEqual([sample.geoLat, sample.geoLng], [23.1765, 75.7885])
console.log('Verified the public source map and fictional Ujjain input')
