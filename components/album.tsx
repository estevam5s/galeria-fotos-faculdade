'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Capitulo, Foto } from '@/lib/galeria'
import { Dir, Esq, Xis } from './icones'
const limpo = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function Album({ fotos, capitulos, q = '', semFiltro }: { fotos: Foto[]; capitulos: Capitulo[]; q?: string; semFiltro?: boolean }) {
  const [busca, setBusca] = useState(q), [cap, setCap] = useState(''), [tipo, setTipo] = useState(false), [n, setN] = useState(-1)
  const visor = useRef<HTMLDialogElement>(null), toque = useRef(0)
  const nome = (id: string) => capitulos.find((c) => c.id === id)?.titulo ?? ''
  const ver = fotos.filter((f) => (!cap || f.capitulo === cap) && (!tipo || f.tipo === 'video') && limpo(`${f.titulo} ${f.data} ${f.descricao} ${nome(f.capitulo)}`).includes(limpo(busca.trim())))
  const total = ver.length, atual = ver[n]
  const andar = useCallback((d: number) => setN((i) => (i < 0 ? i : (i + d + total) % total)), [total])
  const abrir = (i: number) => { setN(i); visor.current?.showModal() }
  // o endereço guarda a foto aberta: dá para mandar o link de uma foto só
  useEffect(() => { const i = ver.findIndex((f) => f.id === location.hash.slice(1)); if (i >= 0) abrir(i) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!atual) return
    history.replaceState(null, '', `#${atual.id}`)
    for (const d of [1, -1]) { const f = ver[(n + d + total) % total]; if (f) new Image().src = f.grande }
  }, [atual?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const contar = (id: string) => fotos.filter((f) => f.capitulo === id).length
  return <>
    {!semFiltro && <div className="filtros"><input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nome, lugar ou data" aria-label="Buscar" />
      <button aria-pressed={!cap && !tipo} onClick={() => { setCap(''); setTipo(false) }}>Tudo</button>
      {capitulos.map((c) => <button key={c.id} aria-pressed={cap === c.id} onClick={() => { setCap(c.id); setTipo(false) }}>{c.titulo} {contar(c.id)}</button>)}
      {fotos.some((f) => f.tipo === 'video') && <button aria-pressed={tipo} onClick={() => { setTipo(true); setCap('') }}>Vídeos</button>}</div>}
    <p className="so-leitor" role="status">{total} itens</p>
    <div className="album">{ver.map((f, i) => <button key={f.id} className="foto" style={{ '--r': Math.max(.6, Math.min(1.9, f.largura / f.altura)) } as React.CSSProperties} onClick={() => abrir(i)} aria-label={`Abrir ${f.titulo}, ${f.data}`}>
      <img src={f.pequena} alt="" loading="lazy" decoding="async" />{f.tipo === 'video' && <span className="toca"><i><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z" /></svg></i></span>}<span className="leg">{f.titulo}<small>{f.data}</small></span></button>)}</div>
    {!total && <p className="vazio">Nenhuma foto com essa busca.</p>}
    <dialog className="visor" ref={visor} aria-label="Foto ampliada" onClose={() => { setN(-1); history.replaceState(null, '', location.pathname + location.search) }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') andar(1); if (e.key === 'ArrowLeft') andar(-1) }}>
      {atual && <><div className="palco" onTouchStart={(e) => { toque.current = e.touches.length === 1 ? e.touches[0].clientX : 0 }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - toque.current; if (toque.current && Math.abs(d) > 60 && (visualViewport?.scale ?? 1) < 1.05) andar(d < 0 ? 1 : -1) }}>
        <button className="fechar" aria-label="Fechar" onClick={() => visor.current?.close()}><Xis /></button>
        {total > 1 && <><button className="passa" style={{ left: 18 }} aria-label="Foto anterior" onClick={() => andar(-1)}><Esq /></button><button className="passa" style={{ right: 18 }} aria-label="Próxima foto" onClick={() => andar(1)}><Dir /></button></>}
        {atual.video ? <video key={atual.id} src={atual.video} poster={atual.grande} controls playsInline autoPlay /> : <img key={atual.id} src={atual.grande} alt={atual.titulo} />}
      </div><div className="pe"><div><b>{atual.titulo}</b>{nome(atual.capitulo)}, {atual.data}{atual.descricao && <><br />{atual.descricao}</>}</div><span>{n + 1} de {total}</span></div></>}
    </dialog>
  </>
}
