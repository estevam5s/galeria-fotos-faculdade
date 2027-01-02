import { lerGaleria } from '@/lib/galeria'
export const dynamic = 'force-dynamic'
export async function GET() { const g = await lerGaleria(); return Response.json({ fonte: g.fonte, itens: g.fotos.length, em: new Date().toISOString() }, { headers: { 'cache-control': 'no-store' } }) }
