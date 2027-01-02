// As fotos moram na VPS e são cuidadas em www.estevamsouza.com.br/admin/galeria. Este site lê tudo pelo MCP público,
// só leitura. Se o MCP falhar, vale a última cópia guardada no projeto (npm run reserva).
import reserva from './reserva.json'
export const SITE = process.env.NEXT_PUBLIC_SITE || 'https://galeria-estevam.vercel.app'
const MCP = 'https://www.estevamsouza.com.br/api/mcp/publico'
export interface Capitulo { id: string; titulo: string; subtitulo: string; periodo: string; descricao: string }
export interface Foto { id: string; capitulo: string; tipo: 'foto' | 'video'; titulo: string; data: string; descricao: string; largura: number; altura: number; destaque: boolean; grande: string; pequena: string; video?: string }
export interface Galeria { capitulos: Capitulo[]; fotos: Foto[] }
const nome = (u: string) => `/fotos/${u.split('/').pop()}`
const perto = (g: Galeria): Galeria => ({ ...g, fotos: g.fotos.map((f) => ({ ...f, grande: nome(f.grande), pequena: nome(f.pequena) })) })
export async function lerGaleria(): Promise<Galeria & { fonte: 'mcp' | 'reserva' }> {
  try {
    const r = await fetch(MCP, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'galeria', arguments: {} } }), next: { revalidate: 60 }, signal: AbortSignal.timeout(9000) })
    const j = await r.json(), g = JSON.parse(j.result.content[0].text) as Galeria
    if (j.result.isError || !g.capitulos.length || !g.fotos.length) throw new Error('resposta vazia')
    return { ...perto(g), fonte: 'mcp' }
  } catch (e) { console.error('[galeria] usando a cópia:', e instanceof Error ? e.message : e); return { ...perto(reserva as unknown as Galeria), fonte: 'reserva' } }
}
/** As fotos passam pela rede da Vercel (app/fotos), que guarda cópia por 1 hora; os vídeos vêm direto da VPS. */
export const doCapitulo = (g: Galeria, id: string) => g.fotos.filter((f) => f.capitulo === id)
export const legenda = (f: Foto) => `${f.titulo}, ${f.data}`
