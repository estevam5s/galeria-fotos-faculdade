import type { Metadata } from 'next';
import { PaginaNaoEncontrada } from '@/components/legal/documentos';
import { Efeitos } from '@/components/efeitos';
import { Logo } from '@/components/logo';

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false, follow: true } };
const PAGINAS: [string, string, string][] = [
  ['/', 'Início', 'A história do curso em capítulos'],
  ['/album', 'Álbum completo', 'Todas as fotos e vídeos, com busca'],
  ['https://www.estevamsouza.com.br/contact', 'Contato', 'Pedir a retirada de uma foto ou mandar um recado'],
];

export default function NaoEncontrada() {
  return <><Efeitos /><header className="topo"><div className="topo-dentro"><a className="logo" href="/"><Logo /></a></div></header><main id="conteudo" className="folha-legal"><PaginaNaoEncontrada paginas={PAGINAS} /></main></>;
}
