import type { ReactNode } from 'react'
import { Cabecalho, Efeitos } from './efeitos'
import { Rodape } from './secoes'
import { Logo } from './logo'
import { LEGAL_LINKS } from '@/lib/legal-links'
import type { Galeria } from '@/lib/galeria'
export function Casca({ g, children }: { g: Galeria; children: ReactNode }) {
  const caps = g.capitulos.map((c) => ({ nome: c.titulo, href: `/capitulo/${c.id}` })), d = g.fotos.filter((f) => f.destaque && f.tipo === 'foto')
  return <><a className="pular" href="#conteudo">Ir para o conteúdo</a><Efeitos />
    <Cabecalho logo={<Logo />} fora={{ nome: 'Site do Estevam', href: 'https://www.estevamsouza.com.br' }} busca={{ rota: '/album', dica: 'Buscar uma foto' }} sobre="As fotos do curso de Sistemas de Informação de Estevam Souza, do primeiro projeto à colação de grau."
      menu={[{ nome: 'Início', href: '/' }, { nome: 'A história', href: '/#sobre' }, { nome: 'Capítulos', href: '/#categorias', sub: caps }, { nome: 'Álbum', href: '/album' }, { nome: 'Contato', href: '/#contato' }]} />
    <main id="conteudo">{children}</main>
    <Rodape logo={<Logo />} titulo="Encontre uma foto" campo={{ rota: '/album', dica: 'Nome, lugar ou data', texto: 'Procure pelo nome de quem aparece, pelo evento ou pela época.' }}
      colunas={[{ nome: 'Site', elos: [{ nome: 'Início', href: '/' }, { nome: 'Álbum completo', href: '/album' }, { nome: 'Contato', href: '/#contato' }] }, { nome: 'Capítulos', elos: caps }, { nome: 'Documentos', elos: LEGAL_LINKS.map(([href, nome]) => ({ nome, href })) }]}
      tituloFotos="Do álbum" fotos={d.slice(-4).map((f) => ({ src: f.pequena, href: `/album#${f.id}`, alt: f.titulo }))} /></>
}
