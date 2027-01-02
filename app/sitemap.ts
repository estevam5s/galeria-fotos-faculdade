import type { MetadataRoute } from 'next'
import { LEGAL } from '@/lib/legal'
import { lerGaleria, SITE } from '@/lib/galeria'
export default async (): Promise<MetadataRoute.Sitemap> => ['/', '/album', ...(await lerGaleria()).capitulos.map((c) => `/capitulo/${c.id}`), '/legal', ...LEGAL.map((d) => `/legal/${d.slug}`)].map((r) => ({ url: SITE + r }))
