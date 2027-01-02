import { Casca } from '@/components/casca'
import { Abertura, Cartelas, Larga, Mensagem, Perguntas, Selecionados, Servicos, Sobre, Titulo } from '@/components/secoes'
import { Marca } from '@/components/logo'
import { doCapitulo, legenda, lerGaleria, type Foto } from '@/lib/galeria'
export const revalidate = 60
export const metadata = { alternates: { canonical: '/' } }
export default async function Inicio() {
  const g = await lerGaleria(), so = g.fotos.filter((f) => f.tipo === 'foto')
  // a escolha é feita no painel (estrela). A foto preferida é só uma preferência: se sair do ar, entra outra do mesmo capítulo.
  const boa = (cap: string, k = 0, deitada = false, pref = ''): Foto => { const l = so.filter((f) => f.capitulo === cap), p = l.find((f) => f.id === pref); if (p) return p; const s = [...l.filter((f) => f.destaque), ...l.filter((f) => !f.destaque)], m = deitada ? s.filter((f) => f.largura > f.altura) : s; return m[k] ?? s[k] ?? s[0] ?? so[0] }
  const cap = (id: string) => g.capitulos.find((c) => c.id === id) ?? g.capitulos[0]
  const plano = (nome: string, l: Foto[], href: string) => ({ nome, nota: 'Fotos e vídeos', numero: String(l.length), itens: [...new Set(l.map((f) => f.titulo.replace(/ \d+$/, '')))].slice(0, 4), href, botao: 'Ver as fotos' })
  const ano = (f: Foto) => f.data.match(/\d{4}$/)?.[0] ?? '', anos = [...new Set(g.fotos.map(ano))].filter(Boolean).sort()
  const aba = (id: string, nome: string, k: number) => { const c = cap(id), f = boa(id, k, true); return { nome, texto: c.descricao, itens: [c.subtitulo, c.periodo, `${doCapitulo(g, c.id).length} registros`], imagem: f.grande, alt: legenda(f), href: `/capitulo/${c.id}`, botao: 'Ver as fotos' } }
  const larga = boa('momentos', 1, true, 'momentos-017'), capa = boa('celebracao', 0, false, 'celebracao-121')
  return <Casca g={g}>
    <Abertura sobre="Sistemas de Informação" um="Minha" pilula={boa('momentos', 0, true, 'momentos-013').pequena} forte="Formatura" fina="" fundo={<img src={capa.grande} alt={legenda(capa)} fetchPriority="high" style={{ objectPosition: '50% 32%' }} />} />
    <Sobre titulo={<Titulo recuo rotulo="A história" um="Do primeiro projeto" dois={<>até o dia da <b>beca</b></>} />} abas={[aba('inicio', 'O começo', 0), aba('jornada', 'A jornada', 0), aba('momentos', 'O dia a dia', 0)]}
      contas={[{ n: so.length, nome: 'Fotos guardadas' }, { n: g.capitulos.length, nome: 'Capítulos' }, { n: Number(anos.at(-1)) - Number(anos[0]), nome: 'Anos de história' }]} />
    <Servicos titulo={<Titulo centro rotulo="O que ficou" um="Quatro lembranças" dois={<>de <b>sala</b> e de laboratório</>} />} itens={[['jornada-005', 'jornada'], ['momentos-011', 'momentos'], ['momentos-016', 'momentos'], ['momentos-020', 'momentos']].map(([pref, c], i) => { const f = boa(c, i, false, pref); return { nome: f.titulo, texto: f.descricao || cap(f.capitulo).descricao, imagem: f.pequena, alt: '', href: `/album#${f.id}`, elo: f.data } })} />
    <Selecionados um="Os grandes" dois="capítulos" itens={(['jornada', 'jantar', 'celebracao'] as const).map((id, i) => { const c = cap(id), f = boa(id, i ? 0 : 1, true, id === 'jantar' ? 'jantar-065' : id === 'celebracao' ? 'celebracao-123' : id === 'jornada' ? 'jornada-006' : ''); return { nome: c.titulo, texto: c.descricao, imagem: f.grande, alt: '', href: `/capitulo/${c.id}`, elo: 'Ver o capítulo', selo: c.periodo } })} />
    <Perguntas titulo={<Titulo rotulo="Linha do tempo" um="Cada época" dois={<>com o seu <b>motivo</b></>} />} fotos={[boa('celebracao', 0, false, 'celebracao-108').pequena, boa('celebracao', 1, false, 'celebracao-114').grande]} itens={g.capitulos.slice(0, 5).map((c) => ({ p: `${c.titulo}, ${c.periodo}`, r: c.descricao }))} />
    <Larga><img src={larga.grande} alt={legenda(larga)} loading="lazy" /></Larga>
    <Cartelas icone={<Marca />} titulo={<Titulo recuo rotulo="Por onde começar" um="Escolha o capítulo" dois={<>ou o <b>ano</b> da lembrança</>} />} jeitos={[{ nome: 'Capítulo', planos: g.capitulos.slice(-4).map((c) => plano(c.titulo, doCapitulo(g, c.id), `/capitulo/${c.id}`)) }, { nome: 'Ano', planos: anos.slice(-4).map((a) => plano(a, g.fotos.filter((f) => ano(f) === a), `/album?q=${a}`)) }]} />
    <Mensagem um="Você aparece aqui" dois="mande uma" forte="mensagem" botao="Conversar" href="https://www.estevamsouza.com.br/#contact" texto="Quer uma foto em tamanho grande, tem outra para somar ao álbum ou prefere que a sua saia do ar? Fale direto com o Estevam pelo site pessoal." marcas={g.capitulos.map((c) => ({ nome: `${c.titulo}, ${c.periodo}` }))} />
  </Casca>
}
