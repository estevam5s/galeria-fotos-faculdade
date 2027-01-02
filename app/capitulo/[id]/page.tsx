import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Casca } from '@/components/casca'
import { Album } from '@/components/album'
import { doCapitulo, lerGaleria } from '@/lib/galeria'
export const revalidate = 60
type P = { params: Promise<{ id: string }> }
export const generateStaticParams = async () => (await lerGaleria()).capitulos.map((c) => ({ id: c.id }))
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, c = (await lerGaleria()).capitulos.find((x) => x.id === id); return c ? { title: c.titulo, description: c.descricao, alternates: { canonical: `/capitulo/${id}` } } : {} }
export default async function Pagina({ params }: P) {
  const { id } = await params, g = await lerGaleria(), i = g.capitulos.findIndex((c) => c.id === id), c = g.capitulos[i]
  if (!c) notFound()
  const a = g.capitulos[i - 1], p = g.capitulos[i + 1]
  return <Casca g={g}><section className="capa"><div className="brilho" style={{ right: 0, top: 0, width: 460, height: 380, background: 'linear-gradient(200deg,#8f2e2b,#4c5a2a)' }} /><div className="caixa" style={{ position: 'relative' }}><span className="selo">{c.periodo}</span><h1>{c.titulo}</h1><p>{c.descricao}</p></div></section>
    <div className="caixa"><Album fotos={doCapitulo(g, id)} capitulos={g.capitulos} semFiltro /><nav className="passos" aria-label="Capítulos">{a ? <a className="bt" href={`/capitulo/${a.id}`}>Antes: {a.titulo}</a> : <span />}{p ? <a className="bt" href={`/capitulo/${p.id}`}>Depois: {p.titulo}</a> : <a className="bt" href="/album">Álbum completo</a>}</nav></div></Casca>
}
