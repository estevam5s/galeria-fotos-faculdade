import type { Metadata } from 'next'
import { Casca } from '@/components/casca'
import { Album } from '@/components/album'
import { lerGaleria } from '@/lib/galeria'
export const metadata: Metadata = { title: 'Álbum completo', description: 'Todas as fotos e vídeos, com busca por nome, lugar e data.', alternates: { canonical: '/album' } }
export default async function Pagina({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const g = await lerGaleria(), { q } = await searchParams, b = typeof q === 'string' ? q.slice(0, 80) : ''
  return <Casca g={g}><section className="capa"><div className="caixa"><h1>Álbum <span>completo</span></h1><p>Toque em uma foto para ver em tamanho grande. As setas do teclado passam para a próxima.</p></div></section><div className="caixa" style={{ paddingBottom: 120 }}><Album key={b} fotos={g.fotos} capitulos={g.capitulos} q={b} /></div></Casca>
}
