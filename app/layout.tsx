import type { Metadata, Viewport } from 'next'
import '@fontsource/marcellus/latin-400.css'
import ChatSistema from '@/components/chat-sistema'
import './globals.css'
import { SITE } from '@/lib/galeria'
import Abertura from '@/components/abertura'
const descricao = 'Fotos do curso de Sistemas de Informação de Estevam Souza: primeiros projetos, LTD Estácio, visitas, jantar de formatura e colação de grau.'
export const metadata: Metadata = { metadataBase: new URL(SITE), title: { default: 'Galeria da faculdade, Estevam Souza', template: '%s | Galeria da faculdade' }, description: descricao, alternates: { canonical: './' }, robots: { index: true, follow: true, noimageindex: true }, openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Galeria da faculdade', title: 'Galeria da faculdade, Estevam Souza', description: descricao }, twitter: { card: 'summary_large_image' } }
export const viewport: Viewport = { themeColor: '#151518' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Abertura />{children}<ChatSistema /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ImageGallery', name: 'Galeria da faculdade', url: SITE, description: descricao, inLanguage: 'pt-BR', author: { '@type': 'Person', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' } }) }} /><script src="https://sistemas.estevamsouza.com.br/m.js" data-s={new URL(SITE).host} async /></body></html>
}
