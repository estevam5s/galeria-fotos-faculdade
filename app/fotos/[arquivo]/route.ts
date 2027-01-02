const ORIGEM = 'https://www.estevamsouza.com.br/api/galeria/foto/'
export async function GET(_: Request, { params }: { params: Promise<{ arquivo: string }> }) {
  const { arquivo } = await params
  if (!/^[a-z0-9-]{3,60}-[gp]\.webp$/.test(arquivo)) return new Response(null, { status: 404 })
  const r = await fetch(ORIGEM + arquivo, { cache: 'no-store', signal: AbortSignal.timeout(15000) }).catch(() => null)
  if (!r?.ok) return new Response(null, { status: r?.status === 404 ? 404 : 502, headers: { 'cache-control': 'no-store' } })
  return new Response(r.body, { headers: { 'content-type': 'image/webp', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex, noimageindex', 'cache-control': 'public, max-age=3600', 'vercel-cdn-cache-control': 'public, max-age=3600, stale-while-revalidate=600' } })
}
