import { writeFileSync } from 'node:fs'
const r = await fetch('https://www.estevamsouza.com.br/api/mcp/publico', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'galeria', arguments: {} } }) })
const g = JSON.parse((await r.json()).result.content[0].text)
if (!g.fotos?.length) throw new Error('sem fotos')
writeFileSync(new URL('../lib/reserva.json', import.meta.url), JSON.stringify(g)); console.log(g.fotos.length, 'fotos')
