import type { Metadata } from 'next';
import { ListaLegal, AberturaLegal } from '@/components/legal/documentos';
import { Casca } from '@/components/casca';
import { lerGaleria } from '@/lib/galeria';

const TITULO = 'Documentos legais', TEXTO = 'Termos, privacidade, cookies, segurança e SLA da Galeria da faculdade, em linguagem direta.';
export const metadata: Metadata = { title: TITULO, description: TEXTO, alternates: { canonical: '/legal' }, openGraph: { title: TITULO, description: TEXTO, url: '/legal', type: 'website', images: ['/opengraph-image'] } };

export const revalidate = 300;
export default async function Pagina() {
  return <Casca g={await lerGaleria()}><div className="folha-legal"><AberturaLegal titulo={TITULO} texto={TEXTO} /><ListaLegal /></div></Casca>;
}
